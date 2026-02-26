import { createServer } from "http";
const PORT = process.env.PORT;
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
  { id: 3, name: "Bob" },
];

//# Logger Middleware
//? this function (middleware) logs whatever is typed in the url and method used
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); //? this this is used to go to the next function/middleware
};

//# JSON Middleware
//? this function (middleware) sets the content type to application/json
const jsonMiddleware = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
};

//# Rout handler for GET /api/users
//? this function (handler) handles the get request for /api/users
const getUsersHandler = (req, res) => {
  res.end(JSON.stringify(users));
};

//# Rout handler for GET /api/users/:id
//? this function (handler) handles the get request for /api/users/:id
const getUserByIdHandler = (req, res) => {
  const id = parseInt(req.url.split("/").pop());
  const user = users.find((u) => u.id === id);
  if (user) {
    res.end(JSON.stringify(user));
  }
};

//# Create User Handler
//? this function (handler) handles the create user request
const createUserHandler = (req, res) => {
  let body = "";
  // Listen for data
  req.on("data", (chunk) => {
    body += chunk;
  });
  // Listen for end
  req.on("end", () => {
    const newUser = JSON.parse(body);
    users.push(newUser);
    res.statusCode = 201;
    res.end(JSON.stringify(newUser));
  });
};

//# Not Found Handler
//? this function (handler) handles the not found requests
const notFoundHandler = (req, res) => {
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Not Found" }));
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      if (req.url === "/api/users" && req.method === "GET") {
        getUsersHandler(req, res);
      } else if (req.url.match(/^\/api\/users\/([0-9]+)/) && req.method === "GET") {
        getUserByIdHandler(req, res);
      } else if (req.url === "/api/users" && req.method === "POST") {
        createUserHandler(req, res);
      } else {
        notFoundHandler(req, res);
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
