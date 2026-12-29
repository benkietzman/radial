// vim: fmr=[[[,]]]
///////////////////////////////////////////
// author     : Ben Kietzman
// begin      : 2023-08-29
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
    let s = c.scope('ApplicationsRepositories',
    {
      // [[[ u()
      u: () =>
      {
        c.update('ApplicationsRepositories');
      },
      // ]]]
      a: a,
      c: c,
      filter: ['application', 'identifier', 'name'],
      repos: null
    });
    // ]]]
    // [[[ enter()
    s.enter = (ev) =>
    {
      if (ev && ev.key === 'Enter')
      {
        s.search();
      }
    };
    // ]]]
    // [[[ init()
    s.init = async () =>
    {
      if (!s.repos)
      {
        s.info.v = 'Retrieving repositories...';
        let response = await c.wsRequest('radial', {Interface: 'central', 'Function': 'repos'});
        let error = {};
        s.info.v = null;
        if (c.wsResponse(response, error))
        {
          s.repos = response.Response;
          s.params();
        }
        else
        {
          c.pushErrorMessage(error.message);
        }
      }
      else
      {
        s.params();
      }
    };
    // ]]]
    // [[[ loadApplications()
    s.loadApplications = async () =>
    {
      if (s.repo?.v?.id)
      {
        s.info.v = 'Retrieving applications...';
        let response = await c.wsRequest('radial', {Interface: 'database', Database: 'central_r', Query: 'select a.id, a.name application, b.identifier, b.name, c.pattern, c.repo from application a, application_repo b, repo c where a.id = b.application_id and b.repo_id = c.id and c.id = \''+c.esc(s.repo.v.id)+'\''+((s.identifier.v && s.identifier.v.trim() != '')?' and lower(b.identifier) = lower(\''+c.esc(s.identifier.v)+'\')':'')+' order by a.name'});
        let error = {};
        s.info.v = null;
        if (c.wsResponse(response, error))
        {
          s.applications = response.Response;
          for (let i = 0; i < s.applications.length; i++)
          {
            if (s.applications[i].pattern != '')
            {
              s.applications[i].website = s.applications[i].pattern.replace('[IDENTIFIER]', s.applications[i].identifier);
            }
          }
          s.u();
        }
        else
        {
          c.pushErrorMessage(error.message);
        }
      }
    };
    // ]]]
    // [[[ params()
    s.params = () =>
    {
      if (!s.repo.v && s.repos && s.repos.length > 0)
      {
        s.repo.v = s.repos[0];
      }
      if (c.isParam(nav, 'repo'))
      {
        let bFound = false;
        let repo = c.getParam(nav, 'repo');
        for (let i = 0; !bFound && i < s.repos.length; i++)
        {
          if (s.repos[i].id == repo || s.repos[i].repo == repo)
          {
            bFound = true;
            s.repo.v = s.repos[i];
          }
        }
        if (c.isParam(nav, 'id'))
        {
          s.identifier.v = c.getParam(nav, 'id');
        }
        s.loadApplications();
      }
      s.u();
    };
    // ]]]
    // [[[ search()
    s.search = () =>
    {
      s.applications = null;
      s.loadApplications();
    };
    // ]]]
    // [[[ main
    c.setMenu('Applications', 'Repositories');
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
    }, 'ApplicationsRepositories');
    // ]]]
  },
  // ]]]
  // [[[ template
  template: `
  <div class="row">
    <div class="col-md-3">
      <h5 class="page-header">Search Options</h5>
      <div class="input-group"><span class="input-group-text">Repository</span><select c-model="repo" class="form-control" c-json>{{#each repos}}<option value="{{json .}}">{{repo}}</option>{{/each}}</select></div>
      <div class="input-group"><span class="input-group-text">Identifier</span><input type="text" c-model="identifier" class="form-control" c-keyup="enter(event)"></div>
      <button class="btn btn-primary bi bi-search float-end" c-click="search()" title="Search"></button>
    </div>
    <div class="col-md-9 table-responsive">
      <h3 class="page-header">Applications</h3>
      <div class="input-group float-end"><span class="input-group-text">Narrow</span><input type="text" class="form-control" id="narrow" c-model="narrow" c-render placeholder="Narrow Results"></div>
      <div c-model="info" class="text-warning"></div>
      {{#if applications}}
      <table class="table table-condensed table-striped">
        <tr>
          <th>Application</th>
          <th>Repository</th>
          <th>Identifier</th>
          <th>Name</th>
        </tr>
        {{#eachFilter applications filter narrow}}
        <tr>
          <td valign="top"><a href="#/Applications/{{id}}">{{application}}</a></td>
          <td valign="top">{{repo}}</td>
          <td valign="top">{{#if website}}<a href="{{website}}" target="_blank">{{identifier}}</a>{{else}}{{identifier}}{{/if}}</td>
          <td valign="top">{{name}}</td>
        </tr>
        {{/eachFilter}}
      </table>
      {{/if}}
    </div>
  </div>
  `
  // ]]]
}
