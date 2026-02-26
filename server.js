//# this is a method to send requests to a client from a server
import http from "http";
import fs from "fs/promises";
import url from "url";
import path from "path";

//? why these are named like that? it's because in older CommonJS modules,
//? __filename and __dirname were global variables that were available by default and this was their names
//$ now we are constructing them from scratch
const __filename = url.fileURLToPath(import.meta.url); //? this is a method to get the file name of a file (import.meta.url is a global variable that holds the URL of the current module)
const __dirname = path.dirname(__filename); //? this is a method to get the directory name of a file
console.log(__filename, __dirname);

//? here what happens is you access the server using localhost:3000 in your browser
//? and the server sends a response to the client (the user of the website)
const server = http.createServer(async (req, res) => {
  //# here we will talk about the response object
  // res.setHeader("Content-Type", "text/html");
  // res.statusCode = 404; //? this is a method to set the status code of the response
  // res.writeHead(404, { "Content-Type": "text/html" }); //? this is a shorthand version
  //
  // res.write("Hello World"); //? this is a method to send responses to a client
  // res.end(); //? this is a method to end the response
  // res.end("<h1>Hello World</h1>"); //? this is a shorthand version

  //# here we will talk about the request object
  //   console.log(req.url);
  //   console.log(req.method);
  //   console.log(req.headers);
  //   console.log(req.statusCode);

  //# now let's create a very simple router
  /*
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home</h1>");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>About</h1>");
  } else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>Not Found</h1>");
  }
*/
  //# this is a better routing
  try {
    if (req.method === "GET") {
      //$ this is assaigning the path of the file
      let filePath;
      if (req.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
      } else if (req.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
      } else {
        throw new Error("Not Found");
      }

      //$ this is how you pass the file to the client
      const data = await fs.readFile(filePath);
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    } else {
      res.writeHead(405, { "Content-Type": "text/html" });
      res.end("<h1>Method Not Allowed</h1>");
      throw new Error("Method Not Allowed");
    }
  } catch (error) {
    console.log(error);
    res.writeHead(500, { "Content-Type": "text/html" });
    res.end("<h1>Internal Server Error</h1>");
  }
});

//? this tells the browser to set up the server and start listening for requests on port 3000
//* you already created the server above, now you are just telling it to listen for requests on port 3000
const PORT = process.env.PORT; // you can access the .env file because we used the --env-file=.env flag in the package.json file
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
