// -*- C++ -*-
// Radial
// -------------------------------------
// file       : maestro.cpp
// author     : Ben Kietzman
// begin      : 2026-10-07
// copyright  : Ben Kietzman
// email      : ben@kietzman.org
#include "include/Maestro"
using namespace radial;
Maestro *gpMaestro = NULL;
void autoMode(string strPrefix, const string strOldMaster, const string strNewMaster);
void callback(string strPrefix, const string strPacket, const bool bResponse);
void callbackInotify(string strPrefix, const string strPath, const string strFile);
JSValue js_alert(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_alert(ctx, obj, argc, argv);}
JSValue js_application(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_application(ctx, obj, argc, argv);}
JSValue js_applicationNotify(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_applicationNotify(ctx, obj, argc, argv);}
JSValue js_atob(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_atob(ctx, obj, argc, argv);}
JSValue js_btoa(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_btoa(ctx, obj, argc, argv);}
JSValue js_centralmon(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_centralmon(ctx, obj, argc, argv);}
JSValue js_chat(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_chat(ctx, obj, argc, argv);}
JSValue js_command(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_command(ctx, obj, argc, argv);}
JSValue js_curl(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_curl(ctx, obj, argc, argv);}
JSValue js_dataClose(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataClose(ctx, obj, argc, argv);}
JSValue js_dataDirectoryAdd(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataDirectoryAdd(ctx, obj, argc, argv);}
JSValue js_dataDirectoryList(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataDirectoryList(ctx, obj, argc, argv);}
JSValue js_dataDirectoryRemove(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataDirectoryRemove(ctx, obj, argc, argv);}
JSValue js_dataGetline(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataGetline(ctx, obj, argc, argv);}
JSValue js_dataOpen(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataOpen(ctx, obj, argc, argv);}
JSValue js_dataRead(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataRead(ctx, obj, argc, argv);}
JSValue js_dataRemove(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataRemove(ctx, obj, argc, argv);}
JSValue js_dataWrite(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dataWrite(ctx, obj, argc, argv);}
JSValue js_db(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_db(ctx, obj, argc, argv);}
JSValue js_dbquery(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dbquery(ctx, obj, argc, argv);}
JSValue js_dbupdate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_dbupdate(ctx, obj, argc, argv);}
JSValue js_email(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_email(ctx, obj, argc, argv);}
JSValue js_esc(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_esc(ctx, obj, argc, argv);}
JSValue js_flow(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_flow(ctx, obj, argc, argv);}
JSValue js_flowResponse(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_flowResponse(ctx, obj, argc, argv);}
JSValue js_getError(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getError(ctx, obj, argc, argv);}
JSValue js_getInterfaces(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getInterfaces(ctx, obj, argc, argv);}
JSValue js_getLinks(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getLinks(ctx, obj, argc, argv);}
JSValue js_getNode(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getNode(ctx, obj, argc, argv);}
JSValue js_getRequest(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getRequest(ctx, obj, argc, argv);}
JSValue js_getResponse(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getResponse(ctx, obj, argc, argv);}
JSValue js_getStatus(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getStatus(ctx, obj, argc, argv);}
JSValue js_getUserFirstName(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getUserFirstName(ctx, obj, argc, argv);}
JSValue js_getUserID(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getUserID(ctx, obj, argc, argv);}
JSValue js_getUserLastName(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_getUserLastName(ctx, obj, argc, argv);}
JSValue js_groupNotify(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_groupNotify(ctx, obj, argc, argv);}
JSValue js_hub(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_hub(ctx, obj, argc, argv);}
JSValue js_isGlobalAdmin(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_isGlobalAdmin(ctx, obj, argc, argv);}
JSValue js_isLocalAdmin(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_isLocalAdmin(ctx, obj, argc, argv);}
JSValue js_isValid(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_isValid(ctx, obj, argc, argv);}
JSValue js_junction(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_junction(ctx, obj, argc, argv);}
JSValue js_killed(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_killed(ctx, obj, argc, argv);}
JSValue js_live(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_live(ctx, obj, argc, argv);}
JSValue js_log(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_log(ctx, obj, argc, argv);}
JSValue js_logger(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_logger(ctx, obj, argc, argv);}
JSValue js_msleep(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_msleep(ctx, obj, argc, argv);}
JSValue js_mutexCreate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mutexCreate(ctx, obj, argc, argv);}
JSValue js_mutexDestroy(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mutexDestroy(ctx, obj, argc, argv);}
JSValue js_mutexLock(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mutexLock(ctx, obj, argc, argv);}
JSValue js_mutexUnlock(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mutexUnlock(ctx, obj, argc, argv);}
JSValue js_mysqlQuery(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mysqlQuery(ctx, obj, argc, argv);}
JSValue js_mysqlUpdate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_mysqlUpdate(ctx, obj, argc, argv);}
JSValue js_notify(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_notify(ctx, obj, argc, argv);}
JSValue js_semCreate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_semCreate(ctx, obj, argc, argv);}
JSValue js_semDestroy(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_semDestroy(ctx, obj, argc, argv);}
JSValue js_semPost(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_semPost(ctx, obj, argc, argv);}
JSValue js_semWait(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_semWait(ctx, obj, argc, argv);}
JSValue js_serverNotify(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_serverNotify(ctx, obj, argc, argv);}
JSValue js_setError(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_setError(ctx, obj, argc, argv);}
JSValue js_setRequest(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_setRequest(ctx, obj, argc, argv);}
JSValue js_setResponse(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_setResponse(ctx, obj, argc, argv);}
JSValue js_setStatus(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_setStatus(ctx, obj, argc, argv);}
JSValue js_sqliteCreate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sqliteCreate(ctx, obj, argc, argv);}
JSValue js_sqliteDatabases(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sqliteDatabases(ctx, obj, argc, argv);}
JSValue js_sqliteDrop(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sqliteDrop(ctx, obj, argc, argv);}
JSValue js_sqliteQuery(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sqliteQuery(ctx, obj, argc, argv);}
JSValue js_sshConnect(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sshConnect(ctx, obj, argc, argv);}
JSValue js_sshDisconnect(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sshDisconnect(ctx, obj, argc, argv);}
JSValue js_sshSend(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_sshSend(ctx, obj, argc, argv);}
JSValue js_storageAdd(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_storageAdd(ctx, obj, argc, argv);}
JSValue js_storageRemove(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_storageRemove(ctx, obj, argc, argv);}
JSValue js_storageRetrieve(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_storageRetrieve(ctx, obj, argc, argv);}
JSValue js_storageRetrieveKeys(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_storageRetrieveKeys(ctx, obj, argc, argv);}
JSValue js_storageUpdate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_storageUpdate(ctx, obj, argc, argv);}
JSValue js_terminalConnect(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalConnect(ctx, obj, argc, argv);}
JSValue js_terminalCtrl(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalCtrl(ctx, obj, argc, argv);}
JSValue js_terminalDisconnect(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalDisconnect(ctx, obj, argc, argv);}
JSValue js_terminalDown(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalDown(ctx, obj, argc, argv);}
JSValue js_terminalEnter(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalEnter(ctx, obj, argc, argv);}
JSValue js_terminalEscape(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalEscape(ctx, obj, argc, argv);}
JSValue js_terminalFind(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalFind(ctx, obj, argc, argv);}
JSValue js_terminalFunction(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalFunction(ctx, obj, argc, argv);}
JSValue js_terminalGet(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalGet(ctx, obj, argc, argv);}
JSValue js_terminalGetSocketTimeout(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalGetSocketTimeout(ctx, obj, argc, argv);}
JSValue js_terminalHome(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalHome(ctx, obj, argc, argv);}
JSValue js_terminalKeypadEnter(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalKeypadEnter(ctx, obj, argc, argv);}
JSValue js_terminalLeft(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalLeft(ctx, obj, argc, argv);}
JSValue js_terminalRight(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalRight(ctx, obj, argc, argv);}
JSValue js_terminalScreen(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalScreen(ctx, obj, argc, argv);}
JSValue js_terminalSend(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalSend(ctx, obj, argc, argv);}
JSValue js_terminalSetSocketTimeout(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalSetSocketTimeout(ctx, obj, argc, argv);}
JSValue js_terminalShiftFunction(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalShiftFunction(ctx, obj, argc, argv);}
JSValue js_terminalTab(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalTab(ctx, obj, argc, argv);}
JSValue js_terminalUp(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalUp(ctx, obj, argc, argv);}
JSValue js_terminalWait(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_terminalWait(ctx, obj, argc, argv);}
JSValue js_threadCreate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_threadCreate(ctx, obj, argc, argv);}
JSValue js_threadDetach(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_threadDetach(ctx, obj, argc, argv);}
JSValue js_threadJoin(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_threadJoin(ctx, obj, argc, argv);}
JSValue js_userNotify(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_userNotify(ctx, obj, argc, argv);}
JSValue js_vaultAdd(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_vaultAdd(ctx, obj, argc, argv);}
JSValue js_vaultRemove(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_vaultRemove(ctx, obj, argc, argv);}
JSValue js_vaultRetrieve(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_vaultRetrieve(ctx, obj, argc, argv);}
JSValue js_vaultRetrieveKeys(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_vaultRetrieveKeys(ctx, obj, argc, argv);}
JSValue js_vaultUpdate(JSContext *ctx, JSValueConst obj, int argc, JSValueConst *argv) {return gpMaestro->js_vaultUpdate(ctx, obj, argc, argv);}
int main(int argc, char *argv[])
{
  string strPrefix = "maestro->main()";
  gpMaestro = new Maestro(strPrefix, argc, argv, &callback, &callbackInotify);
  gpMaestro->enableWorkers();
  gpMaestro->setAutoMode(&autoMode);
  gpMaestro->jsreg({{"alert", js_alert}, {"application", js_application}, {"applicationNotify", js_applicationNotify}, {"atob", js_atob}, {"btoa", js_btoa}, {"centralmon", js_centralmon}, {"chat", js_chat}, {"command", js_command}, {"curl", js_curl}, {"dataClose", js_dataClose}, {"dataDirectoryAdd", js_dataDirectoryAdd}, {"dataDirectoryList", js_dataDirectoryList}, {"dataDirectoryRemove", js_dataDirectoryRemove}, {"dataGetline", js_dataGetline}, {"dataOpen", js_dataOpen}, {"dataRead", js_dataRead}, {"dataRemove", js_dataRemove}, {"dataWrite", js_dataWrite}, {"db", js_db}, {"dbquery", js_dbquery}, {"dbupdate", js_dbupdate}, {"email", js_email}, {"esc", js_esc}, {"flow", js_flow}, {"flowResponse", js_flowResponse}, {"getError", js_getError}, {"getInterfaces", js_getInterfaces}, {"getLinks", js_getLinks}, {"getNode", js_getNode}, {"getRequest", js_getRequest}, {"getResponse", js_getResponse}, {"getStatus", js_getStatus}, {"getUserFirstName", js_getUserFirstName}, {"getUserID", js_getUserID}, {"getUserLastName", js_getUserLastName}, {"groupNotify", js_groupNotify}, {"hub", js_hub}, {"isGlobalAdmin", js_isGlobalAdmin}, {"isLocalAdmin", js_isLocalAdmin}, {"isValid", js_isValid}, {"junction", js_junction}, {"killed", js_killed}, {"live", js_live}, {"log", js_log}, {"logger", js_logger}, {"msleep", js_msleep}, {"mutexCreate", js_mutexCreate}, {"mutexDestroy", js_mutexDestroy}, {"mutexLock", js_mutexLock}, {"mutexUnlock", js_mutexUnlock}, {"mysqlQuery", js_mysqlQuery}, {"mysqlUpdate", js_mysqlUpdate}, {"notify", js_notify}, {"semCreate", js_semCreate}, {"semDestroy", js_semDestroy}, {"semPost", js_semPost}, {"semWait", js_semWait}, {"serverNotify", js_serverNotify}, {"setError", js_setError}, {"setRequest", js_setRequest}, {"setResponse", js_setResponse}, {"setStatus", js_setStatus}, {"sqliteCreate", js_sqliteCreate}, {"sqliteDatabases", js_sqliteDatabases}, {"sqliteDrop", js_sqliteDrop}, {"sqliteQuery", js_sqliteQuery}, {"sshConnect", js_sshConnect}, {"sshDisconnect", js_sshDisconnect}, {"sshSend", js_sshSend}, {"storageAdd", js_storageAdd}, {"storageRemove", js_storageAdd}, {"storageRetrieve", js_storageRetrieve}, {"storageRetrieveKeys", js_storageRetrieve}, {"storageUpdate", js_storageUpdate}, {"terminalConnect", js_terminalConnect}, {"terminalCtrl", js_terminalCtrl}, {"terminalDisconnect", js_terminalDisconnect}, {"terminalDown", js_terminalDown}, {"terminalEnter", js_terminalEnter}, {"terminalEscape", js_terminalEscape}, {"terminalFind", js_terminalFind}, {"terminalFunction", js_terminalFunction}, {"terminalGet", js_terminalGet}, {"terminalGetSocketTimeout", js_terminalGetSocketTimeout}, {"terminalHome", js_terminalHome}, {"terminalKeypadEnter", js_terminalKeypadEnter}, {"terminalLeft", js_terminalLeft}, {"terminalRight", js_terminalRight}, {"terminalScreen", js_terminalScreen}, {"terminalSend", js_terminalSend}, {"terminalSetSocketTimeout", js_terminalSetSocketTimeout}, {"terminalShiftFunction", js_terminalShiftFunction}, {"terminalTab", js_terminalTab}, {"terminalUp", js_terminalUp}, {"terminalWait", js_terminalWait}, {"threadCreate", js_threadCreate}, {"threadDetach", js_threadDetach}, {"threadJoin", js_threadJoin}, {"userNotify", js_userNotify}, {"vaultAdd", js_vaultAdd}, {"vaultRemove", js_vaultRemove}, {"vaultRetrieve", js_vaultRetrieve}, {"vaultRetrieveKeys", js_vaultRetrieveKeys}, {"vaultUpdate", js_vaultUpdate}});
  gpMaestro->process(strPrefix);
  delete gpMaestro;
  return 0;
}
void autoMode(string strPrefix, const string strOldMaster, const string strNewMaster)
{
  thread threadAutoMode(&Maestro::autoMode, gpMaestro, strPrefix, strOldMaster, strNewMaster);
  pthread_setname_np(threadAutoMode.native_handle(), "autoMode");
  threadAutoMode.detach();
}
void callback(string strPrefix, const string strPacket, const bool bResponse)
{
  gpMaestro->callback(strPrefix, strPacket, bResponse);
}
void callbackInotify(string strPrefix, const string strPath, const string strFile)
{
  gpMaestro->callbackInotify(strPrefix, strPath, strFile);
}
