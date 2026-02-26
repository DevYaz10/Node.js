//$ a library that is used to work with the operating system
import os from "os";

//# info about current user
console.log(os.userInfo());

//# total memory
console.log(os.totalmem());

//# free memory
console.log(os.freemem());

//# cpu info (array of objects for each cpu core)
console.log(os.cpus());
