
const os = require('os');

console.log(os.platform());
console.log(os.arch());
console.log(Math.round(os.totalmem()/1024 ** 3),'GB');
