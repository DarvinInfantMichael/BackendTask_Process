const os = require ("os");

const convertToGB = (bytes) =>{

    return (bytes /1024/1024/1024).toFixed(2) + "GB";

};

console.log("======== SYSTEM INFORMATION ========");

console.log("HostName :",os.hostname());
console.log("PlatForm :",os.platform());
console.log("Architecture :",os.arch());

console.log("CPU Information:");
console.log(os.cpus());

console.log("Total RAM:" , convertToGB(os.totalmem()));
console.log("Free RAM:" , convertToGB(os.freemem()));









