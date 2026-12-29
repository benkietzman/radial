// vim: fmr=[[[,]]]
///////////////////////////////////////////
// author     : Ben Kietzman
// begin      : 2023-07-25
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
    let s = c.scope('ApplicationsSchedule',
    {
      // [[[ u()
      u: () =>
      {
        c.update('ApplicationsSchedule');
      },
      // ]]]
      a: a,
      c: c
    });
    // ]]]
    // [[[ loadIssues()
    s.loadIssues = async () =>
    {
      s.issues = null;
      s.issues = [];
      s.info.v = 'Retrieving issues...';
      let response = await c.wsRequest('radial', {Interface: 'central', 'Function': 'applicationIssues', Request: {release: 1}});
      let error = {};
      s.info.v = null;
      if (c.wsResponse(response, error))
      {
        s.issues = response.Response;
        s.u();
        let uniqueAppIds = [...new Set(s.issues.map((issue) => issue.application_id).filter(Boolean))];
        let appCache = {};
        await Promise.all([
          ...uniqueAppIds.map(async (appId) =>
          {
            let resApp = await c.wsRequest('radial', {Interface: 'central', 'Function': 'application', Request: {id: appId}});
            const errApp = {};
            if (c.wsResponse(resApp, errApp))
            {
              appCache[appId] = resApp.Response;
            }
            else
            {
              c.pushErrorMessage(errApp.message);
            }
          }),
          ...s.issues.map(async (issue) =>
          {
            let resComments = await c.wsRequest('radial', {Interface: 'central', 'Function': 'applicationIssueComments', Request: {issue_id: issue.id, limit: 1}});
            const errComments = {};
            if (c.wsResponse(resComments, errComments))
            {
              issue.comments = resComments.Response;
            }
            else
            {
              c.pushErrorMessage(errComments.message);
            }
          })
        ]);
        for (let issue of s.issues)
        {
          if (issue.application_id && appCache[issue.application_id])
          {
            issue.application = appCache[issue.application_id];
          }
        }
        s.u();
      }
      else
      {
        c.pushErrorMessage(error.message);
      }
    };
    // ]]]
    // [[[ main
    c.setMenu('Applications', 'Schedule');
    s.u();
    if (a.ready())
    {
      s.loadIssues();
    }
    else
    {
      s.info.v = 'Authenticating session...';
    }
    c.attachEvent('appReady', (data) =>
    {
      s.info.v = null;
      s.loadIssues();
    }, 'ApplicationsSchedule');
    // ]]]
  },
  // ]]]
  // [[[ template
  template: `
  <div class="row table-responsive">
    <h5 class="page-header">Release Schedule ({{issues.length}})</h5>
    <p>This page provides the upcoming release schedule for application issues.  The issues are sorted according to release date. </p>
    <div c-model="info" class="text-warning"></div>
    {{#if issues}}
    {{#each issues}}
    <div class="row">
      <div class="col-md-4" style="margin: 10px 0px;">
        <div class="card-footer border border-secondary-subtle bg-secondary-subtle" style="padding: 10px;">
          <div class="row"><div class="col-md-12 fw-bold text-nowrap"><a href="#/Applications/{{application.id}}">{{application.name}}</a></div></div>
          <div class="row"><div class="col-md-4">Issue #</div><div class="col-md-8 text-nowrap">{{^if application.id}}<a href="#/Applications/Issues/{{id}}">{{id}}</a>{{else}}<a href="#/Applications/{{application.id}}/Issues/{{id}}">{{id}}</a>{{/if}}{{#ifCond hold "==" 1}}<span class="bg-success" style="margin-left: 20px;">HOLD</span>{{/ifCond}}</div></div>
          <div class="row"><div class="col-md-4">Open</div><div class="col-md-8 text-nowrap">{{open_date}}</div></div>
          {{#if due_date}}
          <div class="row"><div class="col-md-4">Due</div><div class="col-md-8 text-nowrap">{{due_date}}</div></div>
          {{/if}}
          {{#if release_date}}
          <div class="row"><div class="col-md-4">Release</div><div class="col-md-8 text-nowrap">{{release_date}}</div></div>
          {{/if}}
          {{#if close_date}}
          <div class="row"><div class="col-md-4">Close</div><div class="col-md-8 text-nowrap">{{close_date}}</div></div>
          {{/if}}
          {{#ifCond priority ">=" 1}}
          <div class="row"><div class="col-md-4">Priority</div>{{#ifCond ../priority "==" 1}}<div class="col-md-8">Low</div>{{else ifCond ../priority "==" 2}}<div class="col-md-8 text-warning">Medium</div>{{else ifCond ../priority "==" 3}}<div class="col-md-8 text-danger">High</div>{{else}}<div class="col-md-8"><span class="bg-danger">Critical</span></div>{{/ifCond}}</div>
          {{/ifCond}}
          {{#if comments}}
          <div class="row"><div class="col-md-4">Requester</div><div class="col-md-8 text-nowrap"><a href="#/Users/{{comments.[0].user_id}}">{{comments.[0].last_name}}, {{comments.[0].first_name}}</a></div></div>
          {{/if}}
          {{#if assigned}}
          <div class="row"><div class="col-md-4">Assigned</div><div class="col-md-8 text-nowrap"><a href="#/Users/{{assigned.id}}">{{assigned.last_name}}, {{assigned.first_name}}</a></div></div>
          {{/if}}
        </div>
      </div>
      <div class="col-md-8">
        <div class="card border border-{{#ifCond priority "==" 4}}danger{{else}}secondary{{/ifCond}}-subtle" style="margin: 10px 0px;">
          <div class="card-header bg-{{#ifCond priority "==" 4}}danger{{else}}secondary{{/ifCond}} fw-bold text-light">
            {{#if summary}}
            {{summary}}
            {{/if}}
          </div>
          <div class="card-body bg-{{#ifCond priority "==" 4}}danger{{else ifCond ../priority "==" 3}}danger{{else ifCond ../priority "==" 2}}warning{{else}}secondary{{/ifCond}}-subtle">
            <pre style="background: inherit; color: inherit; white-space: pre-wrap; word-break: break-word;">{{{comments.[0].comments}}}</pre>
          </div>
        </div>
      </div>
    </div>
    {{/each}}
    {{/if}}
  </div>
  `
  // ]]]
}
