// vim: fmr=[[[,]]]
///////////////////////////////////////////
// author     : Ben Kietzman
// begin      : 2025-12-03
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
    let s = c.scope('Home',
    {
      // [[[ u()
      u: () =>
      {
        c.update('Home');
      },
      // ]]]
      a: a,
      c: c,
      health: {}
    });
    // ]]]
    // [[[ collapseExpand()
    s.collapseExpand = (strKey) =>
    {
      if (s.health[strKey])
      {
        s.health[strKey].expanded = ((s.health[strKey].expanded)?false:true);
        s.u();
      }
    };
    // ]]]
    // [[[ disableEnable()
    s.disableEnable = (strKey) =>
    {
      if (s.health[strKey] && c.isLocalAdmin('Health'))
      {
        let request = {Interface: 'maestro', 'Function': 'flowExec', Request: {Plan: 'Health', Flow: ((s.health[strKey].enabled == '1')?'disable':'enable'), Request: {system: strKey}}};
        c.wsRequest('radial', request).then((response) =>
        {
          let error = {};
          s.info.v = null;
          if (!c.flowResponse(response, error))
          {
            alert(error.message);
          }
        });
      }
    };
    // ]]]
    // [[[ init()
    s.init = () =>
    {
      s.info.v = "Initializing...";
      if (c.isValid())
      {
        s.user = {first: c.getUserFirstName().charAt(0).toUpperCase() + c.getUserFirstName().slice(1).toLowerCase(), last: c.getUserLastName().charAt(0).toUpperCase() + c.getUserLastName().slice(1).toLowerCase()};
      }
      let request = {Interface: 'maestro', 'Function': 'flowExec', Request: {Plan: 'Health', Flow: 'health'}};
      c.wsRequest('radial', request).then((response) =>
      {
        let error = {};
        s.info.v = null;
        if (c.flowResponse(response, error))
        {
          s.health = null;
          s.health = {};
          if (response.Response && response.Response.Response)
          {
            if (c.isParam(nav, 'app'))
            {
              if (response.Response.Response[c.getParam(nav, 'app')])
              {
                let bExpanded = false;
                if (s.health[c.getParam(nav, 'app')] && s.health[c.getParam(nav, 'app')].expanded)
                {
                  bExpanded = true;
                }
                s.health[c.getParam(nav, 'app')] = response.Response.Response[c.getParam(nav, 'app')];
                s.health[c.getParam(nav, 'app')].expanded = bExpanded;
              }
            }
            else
            {
              let health = {};
              for (let key of Object.keys(s.health))
              {
                let bExpanded = false;
                if (s.health[key].expanded)
                {
                  bExpanded = true;
                }
                health[key] = bExpanded;
              }
              s.health = response.Response.Response;
              for (let key of Object.keys(s.health))
              {
                if (health[key])
                {
                  s.health[key] = bExpanded;
                }
              }
            }
          }
        }
        else
        {
          alert(error.message);
        }
        s.u();
      });
      c.addInterval('Home', 'duration', () =>
      {
        for (let key of Object.keys(s.health))
        {
          if (s.health[key])
          {
            s.health[key].timeDuration.v = c.duration(s.health[key].time);
            s.health[key].validatedDuration.v = c.duration(s.health[key].validated);
          }
        }
      }, 1000);
    };
    // ]]]
    // [[[ silenceUnsilence()
    s.silenceUnsilence = (strKey) =>
    {
      if (s.health[strKey] && (c.isLocalAdmin('Health') || (s.health[strKey].application && c.isLocalAdmin(s.health[strKey].application))))
      {
        let request = {Interface: 'maestro', 'Function': 'flowExec', Request:{Plan: 'Health', Flow: ((s.health[strKey].silenced == '1')?'unsilence':'silence'), Request: {system: strKey}}};
        c.wsRequest('radial', request).then((response) =>
        {
          let error = {};
          s.info.v = null;
          if (!c.flowResponse(response, error))
          {
            alert(error.message);
          }
        });
      }
    };
    // ]]]
    // [[[ main
    c.setMenu('Home');
    s.u();
    if (a.ready())
    {
      s.init();
    }
    else
    {
      s.info.v = 'Authenticating session...';
    }
    c.attachEvent('appReady', (data) =>
    {
      s.info.v = null;
      s.init();
    });
    c.attachEvent('commonWsMessage_'+a.m_strApplication, (data) =>
    {
      if (data.detail && data.detail.Action && data.detail.Action == 'health' && data.detail.system && s.health[data.detail.system])
      {
        s.health[data.detail.system].alarmed = data.detail.alarmed;
        s.health[data.detail.system].enabled = data.detail.enabled;
        s.health[data.detail.system].silenced = data.detail.silenced;
        if (data.detail.errors)
        {
          s.health[data.detail.system].errors = data.detail.errors;
        }
        if (c.isDefined(data.detail.time))
        {
          s.health[data.detail.system].time = data.detail.time;
        }
        s.health[data.detail.system].validated = data.detail.validated;
        s.u();
      }
    });
    // ]]]
  },
  // ]]]
  // [[[ template
  template: `
  <div c-model="info" class="text-warning"></div>
  {{^isValid}}
  <h5 class="text-warning">Please login to view live statistics.</h3>
  {{/isValid}}
  <div class="row">
    {{#each health}}
    <div class="col-auto">
      <div class="card border border-{{^if enabled}}secondary{{else}}{{#if alarmed}}danger{{else}}success{{/if}}{{/if}}-subtle mb-2 mt-3">
        <div class="card-header bg-{{^if enabled}}secondary{{else}}{{#if alarmed}}danger{{else}}success{{/if}}{{/if}}{{#if silenced}}-subtle{{/if}} fw-bold text-center text-nowrap" title="{{full}}">
          <div class="row flex-nowrap">
            <div class="col-auto">
              {{#isLocalAdmin "Health"}}
              <div class="form-check form-switch"><input class="form-check-input border border-{{^if ../enabled}}secondary{{else}}{{#if ../alarmed}}danger{{else}}success{{/if}}{{/if}} bg-{{^if ../enabled}}secondary{{else}}{{#if ../alarmed}}danger{{else}}success{{/if}}{{/if}}-subtle" type="checkbox" c-change="disableEnable('{{@key}}')" title="{{#if ../enabled}}disable{{else}}enable{{/if}}" value="1"{{#if ../enabled}} checked{{/if}}></div>
              {{else}}
              {{#isLocalAdmin application}}
              <div class="form-check form-switch"><input class="form-check-input border border-{{^if ../enabled}}secondary{{else}}{{#if ../alarmed}}danger{{else}}success{{/if}}{{/if}} bg-{{^if ../enabled}}secondary{{else}}{{#if ../alarmed}}danger{{else}}success{{/if}}{{/if}}-subtle" type="checkbox" c-change="disableEnable('{{@key}}')" title="{{#if ../enabled}}disable{{else}}enable{{/if}}" value="1"{{#if ../enabled}} checked{{/if}}></div>
              {{/isLocalAdmin}}
              {{/isLocalAdmin}}
            </div>
            <div class="col" c-click="collapseExpand('{{@key}}')" style="cursor: row-resize;">
              {{name}}
            </div>
            <div class="col-auto">
              {{#isLocalAdmin application}}
              <button class="btn btn-sm btn-{{^if ../enabled}}secondary{{else}}{{#if ../alarmed}}danger{{else}}success{{/if}}{{/if}}{{#if ../silenced}}-subtle{{/if}} bi bi-volume-{{#if ../silenced}}mute{{else}}up{{/if}} float-end" c-click="silenceUnsilence('{{@key}}')" title="{{#if ../silenced}}unsilence{{else}}silence{{/if}}"></button>
              {{/isLocalAdmin}}
            </div>
          </div>
        </div>
        {{#if expanded}}
        {{#if description}}
        <ul class="list-group list-group-flush">
          <li class="list-group-item fw-bold text-nowrap">Description</li><li class="list-group-item ps-4"><pre style="background: inherit; color: inherit; white-space: pre-wrap;">{{{description}}}</pre></li>
        </ul>
        {{/if}}
        {{#if alarmed}}
        <div class="card-body bg-danger-subtle">
          <ul class="list-group list-group-flush bg-danger-subtle text-danger">
            <li class="list-group-item fw-bold">Alerts</li>
            {{#each errors}}
            <li class="list-group-item bg-danger-subtle text-danger">{{.}}</li>
            {{/each}}
          </ul>
        </div>
        {{/if}}
        <ul class="list-group list-group-flush">
          {{#if applications}}<li class="list-group-item fw-bold text-nowrap">Alert - Applications</li>{{#each applications}}<li class="list-group-item ps-4 text-nowrap"><a href="https://loadbalancer.web.att.com/central/#/Applications/?application={{urlEncode .}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
          {{#if groups}}<li class="list-group-item fw-bold text-nowrap">Alert - Groups</li>{{#each groups}}<li class="list-group-item ps-4 text-nowrap"><a href="https://loadbalancer.web.att.com/central/#/Groups/?group={{urlEncode .}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
          {{#if people}}<li class="list-group-item fw-bold text-nowrap">Alert - People</li>{{#each people}}<li class="list-group-item ps-4 text-nowrap"><a href="https://loadbalancer.web.att.com/central/#/Users/?userid={{urlEncode .}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
          {{#if to}}<li class="list-group-item fw-bold text-nowrap">Email - To</li>{{#each to}}<li class="list-group-item ps-4 text-nowrap"><a href="mailto:{{.}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
          {{#if cc}}<li class="list-group-item fw-bold text-nowrap">Email - CC</li>{{#each cc}}<li class="list-group-item ps-4 text-nowrap"><a href="mailto:{{.}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
          {{#if channels}}<li class="list-group-item fw-bold text-nowrap"><span title="Internet Relay Chat">IRC</span> - Channels</li>{{#each channels}}<li class="list-group-item ps-4 text-nowrap"><a href="https://chat.web.att.com/#/connect?{{#isValid}}nick={{@root.user.first}}{{@root.user.last}}&username={{getUserID}}&realname={{@root.user.first}}%20{{@root.user.last}}&{{/isValid}}channels={{sub . 1}}" target="_blank">{{.}}</a></li>{{/each}}{{/if}}
        </ul>
        {{#if alarmed}}
        <div class="card-footer">
          <div class="row">
            <div class="col text-success" title="Alerts have been sent.">
              <i class="bi bi-megaphone"></i>
            </div>
            <div class="col text-end text-success" title="Email notifications have been sent.">
              <i class="bi bi-send"></i>
            </div>
          </div>
        </div>
        {{/if}}
        {{/if}}
        <div class="card-footer">
          <div class="row flex-nowrap">
            <div class="col" c-model="health.{{@key}}.timeDuration" style="font-size: small;" title="Status Change: {{datetime time}} ({{time}})">
            </div>
            <div class="col text-end" c-model="health.{{@key}}.validatedDuration" style="font-size: small;" title="Last Validation: {{datetime validated}} ({{validated}})">
            </div>
          </div>
        </div>
      </div>
    </div>
    {{/each}}
  </div>
  `
  // ]]]
}
