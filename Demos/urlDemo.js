import url from "url";
const urlString = "https://admin2:secret@www.example.com:8080/path?query=1#fragment";

//# URL constructor
//? this is a constructor that creates a URL object
const urlObject = new URL(urlString);
console.log(urlObject);

//# URL formater
//? this is a method that formats a URL object
console.log(urlObject.toString()); // the modern approach
console.log(url.format(urlObject)); // the old approach (but it has some cool options like hiding the authentication info) i.e. url.format(urlObject, { auth: false })

//# Search Params
//? this returns the query string part of the URL
console.log(urlObject.search);

//# URLSearchParams
//? this is a constructor that creates a URLSearchParams object for working with query parameters
const params = new URLSearchParams(urlObject.search);
console.log(params.get('query')); //? gets the value of the 'query' parameter
params.append('limit', '5'); //? adds a new parameter
params.delete('limit'); //? deletes the parameter
console.log(params);