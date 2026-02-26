//! wouldn't work because window object is a browser object only
// console.log(window);

//$ but this is similar to window object
// console.log(globalThis);

//! wouldn't work because document object is a browser object only
// console.log(document);

//$ but this is similar to document object
// console.log(process);

import generateRandomNumber, {celciusToFahrenheit} from "./utils/utils.js";    
// console.log(generateRandomNumber());
// console.log(celciusToFahrenheit(10));

import getPosts, {getPostsLength} from "./controllers/postController.js";
console.log(getPosts());
console.log(getPostsLength());

//# to run the server from anywhere without typing the file name 
// change the package.json file and add a script to run the server
// "scripts": {
//   "start": "node server.js"
// }

//# to run the server in development mode with auto-reload
// change the package.json file and add a script to run the server
// "scripts": {
//   "dev": "nodemon server.js"
// }

//# to run the server in production mode
// change the package.json file and add a script to run the server
// "scripts": {
//   "start": "node server.js"
// }