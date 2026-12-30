// vim: fmr=[[[,]]]
///////////////////////////////////////////
// author     : Ben Kietzman
// begin      : 2023-07-28
// copyright  : Ben Kietzman
// email      : ben@kietzman.org
///////////////////////////////////////////
export default
{
  // [[[ controller()
  controller(id, nav)
  {
    // [[[ prep work
    let a = app;
    let c = common;
    let s = c.scope('ServersStatus',
    {
      // [[[ u()
      u: () =>
      {
        c.update('ServersStatus');
      },
      // ]]]
      a: a,
      c: c
    });
    // ]]]
    // [[[ loadServers()
    s.loadServers = async () =>
    {
      s.monitorRequestId = (s.monitorRequestId || 0) + 1;
      c.removeInterval('ServersStatus', 'monitor');
      s.servers = null;
      s.u();
      s.info.v = 'Retrieving servers...';
      let response = await c.wsRequest('radial', {Interface: 'database', Database: 'central_r', Query: 'select a.id, a.name from server a, application_server b, application c where a.id=b.server_id and b.application_id=c.id and c.name = \'Central Monitor\' order by a.name'});
      if (c.name == 'ServersStatus')
      {
        let error = {};
        s.info.v = null;
        if (c.wsResponse(response, error))
        {
          s.servers = response.Response;
          c.addInterval('ServersStatus', 'monitor', s.monitor, 300000);
          s.monitor();
        }
        else
        {
          c.pushErrorMessage(error.message);
          s.u();
        }
      }
    };
    // ]]]
    // [[[ monitor()
    s.monitor = async () =>
    {
      if (c.isArray(s.servers) && s.servers.length > 0 && c.name == 'ServersStatus')
      {
        let requestId = s.monitorRequestId = (s.monitorRequestId || 0) + 1;
        let servers = s.servers;
        let isStale = () => (requestId !== s.monitorRequestId || c.name != 'ServersStatus');
        s.info.v = 'Updating server status...';
        s.u();
        await Promise.all(servers.map(async (server) =>
        {
          if (server.name && !isStale())
          {
            let systemAlarms = [];
            let processAlarms = [];
            let loadSystem = async () =>
            {
              let response = await c.wsRequest('radial', {Interface: 'central', 'Function': 'monitorSystem', Request: {server: server.name}});
              if (!isStale())
              {
                let error = {};
                if (c.wsResponse(response, error))
                {
                  server.monitor = response.Response;
                  if (c.isObject(server.monitor))
                  {
                    if (c.isObject(server.monitor.data))
                    {
                      server.monitor.data.cpuUsage = Math.round(server.monitor.data.cpuUsage);
                      server.monitor.data.mainUsage = ((server.monitor.data.mainTotal > 0)?Math.round(server.monitor.data.mainUsed * 100 / server.monitor.data.mainTotal):0);
                      server.monitor.data.swapUsage = ((server.monitor.data.swapTotal > 0)?Math.round(server.monitor.data.swapUsed * 100 / server.monitor.data.swapTotal):0);
                    }
                    if (server.monitor.alarms)
                    {
                      systemAlarms.push(server.monitor.alarms);
                    }
                  }
                }
                else
                {
                  c.pushErrorMessage(error.message);
                }
              }
            };
            let loadApplications = async () =>
            {
              let res = await c.wsRequest('radial', {Interface: 'database', Database: 'central_r', Query: 'select distinct a.id, a.name, b.id application_server_id from application a, application_server b, application_server_detail c where a.id=b.application_id and b.id=c.application_server_id and b.server_id = '+server.id+' and c.daemon is not null and c.daemon != \'\' order by a.name'});
              if (!isStale())
              {
                let err = {};
                if (c.wsResponse(res, err))
                {
                  server.applications = (Array.isArray(res.Response)?res.Response:[]);
                  await Promise.all(server.applications.map(async (application) =>
                  {
                    let resDaemon = await c.wsRequest('radial', {Interface: 'database', Database: 'central_r', Query: 'select daemon from application_server_detail where application_server_id = '+application.application_server_id+' and daemon is not null and daemon != \'\' order by daemon'});
                    if (!isStale())
                    {
                      let errDaemon = {};
                      if (c.wsResponse(resDaemon, errDaemon))
                      {
                        application.daemons = (Array.isArray(resDaemon.Response)?resDaemon.Response:[]);
                        await Promise.all(application.daemons.map(async (daemon) =>
                        {
                          let resProcess = await c.wsRequest('radial', {Interface: 'central', 'Function': 'monitorProcess', Request: {server: server.name, process: daemon.daemon}});
                          if (!isStale())
                          {
                            let errProcess = {};
                            if (c.wsResponse(resProcess, errProcess))
                            {
                              daemon.monitor = resProcess.Response;
                              if (c.isObject(daemon.monitor) && daemon.monitor.alarms)
                              {
                                processAlarms.push(daemon.monitor.alarms);
                              }
                            }
                            else
                            {
                              c.pushErrorMessage(errProcess.message);
                            }
                          }
                        }));
                      }
                      else
                      {
                        c.pushErrorMessage(errDaemon.message);
                      }
                    }
                  }));
                }
                else
                {
                  c.pushErrorMessage(err.message);
                }
              }
            };
            await Promise.all([loadSystem(), loadApplications()]);
            if (!isStale())
            {
              server.alarms = [...systemAlarms, ...processAlarms];
              s.u();
            }
          }
        }));
        if (!isStale())
        {
          s.info.v = null;
          s.u();
        }
      }
    };
    // ]]]
    // [[[ main
    c.setMenu('Servers', 'Status');
    s.u();
    if (a.ready())
    {
      s.loadServers();
    }
    else
    {
      s.info.v = 'Authenticating session...';
    }
    c.attachEvent('appReady', (data) =>
    {
      s.info.v = null;
      s.loadServers();
    }, 'ServersStatus');
    // ]]]
  },
  // ]]]
  // [[[ template
  template: `
  <h3 class="page-header">Server Status</h3>
  <div c-model="info" class="text-warning"></div>
  <div class="table-responsive">
    <table class="table table-condensed table-striped">
      <tr>
        <th>Server</th>
        <th>Processes</th>
        <th>CPU Usage</th>
        <th>Memory Usage</th>
        <th>Swap Usage</th>
        <th>Alarms</th>
      </tr>
      {{#each servers}}
      <tr>
        <td valign="top"><a href="#/Servers/{{id}}">{{name}}</a></td>
        <td valign="top" title="{{number monitor.data.processes 0}}">
          {{numberShort monitor.data.processes 0}}
        </td>
        <td valign="top">
          <div class="progress" style="width: 100px;">
            <div class="progress-bar" role="progressbar" aria-valuenow="{{monitor.data.cpuUsage}}" aria-valuemin="0" aria-valuemax="100" style="width: {{numberShort monitor.data.cpuUsage 0}}%;">
              {{numberShort monitor.data.cpuUsage 0}}%
            </div>
          </div>
        </td>
        <td valign="top">
          <div class="progress" style="width: 100px;">
            <div class="progress-bar" role="progressbar" aria-valuenow="{{monitor.data.mainUsage}}" aria-valuemin="0" aria-valuemax="100" style="width: {{numberShort monitor.data.mainUsage 0}}%;">
              {{numberShort monitor.data.mainUsage 0}}%
            </div>
          </div>
        </td>
        <td valign="top">
          <div class="progress" style="width: 100px;">
            <div class="progress-bar" role="progressbar" aria-valuenow="{{monitor.data.swapUsage}}" aria-valuemin="0" aria-valuemax="100" style="width: {{numberShort monitor.data.swapUsage 0}}%;">
              {{numberShort monitor.data.swapUsage 0}}%
            </div>
          </div>
        </td>
        <td valign="top" class="text-danger">
          {{#if alarms}}
          <ul class="list-group">
            {{#each alarms}}
            <li class="list-group-item text-danger">{{.}}</li>
            {{/each}}
          </ul>
          {{/if}}
        </td>
      </tr>
      {{/each}}
    </table>
  </div>
  `
  // ]]]
}
