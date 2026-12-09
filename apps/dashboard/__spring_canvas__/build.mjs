import {spawnSync} from "node:child_process";
const r=spawnSync("../../node_modules/.bin/nx",["run-many","-t","build","-p","@novu/shared","@novu/js","@novu/react","@novu/api","@novu/framework","@novu/maily-core"],{stdio:"inherit",env:{...process.env,NX_SOCKET_DIR:"/tmp/nxs",NX_DAEMON:"false",NX_ISOLATE_PLUGINS:"false"}});
process.exit(r.status??1);
