///////////////////////////////////////////
// author     : Ben Kietzman
// begin      : 2025-12-03
// copyright  : Ben Kietzman
// email      : ben@kietzman.org
///////////////////////////////////////////
let common = new Common(
{
  application: 'Health',
  footer:
  {
    subject: 'Health',
    userid: 'bk6471',
    version: '1.0'
  },
  loads:
  {
    'centralMenu': '/include/common/js/component/centralMenu.js',
    'footer': '/include/common/js/component/footer.js',
    'menu': '/include/common/js/component/menu.js',
    'messages': '/include/common/js/component/messages.js',
    'radialChat': '/include/common/js/component/radialChat.js',
    'radialStatus': '/include/common/js/component/radialStatus.js'
  },
  routes:
  [
    {path: '/Home', name: 'Home', component: '/health/component/Home.js'},
    {path: '/Home/:app', name: 'Home', component: '/health/component/Home.js'},
    {path: '/Login', name: 'Login', component: '/include/common/js/component/Login.js'},
    {path: '/Logout', name: 'Logout', component: '/include/common/js/component/Logout.js'},
    {default: '/Home'}
  ]
});
common.enableJwt(true);
common.enableJwtInclusion(true);
common.setRedirectPath('https://'+location.host+'/health');
common.setSecureLogin(true);
common.wsCreate('radial', location.host, '7797', true, 'radial');
let app = new App(
{
  common: common
});
