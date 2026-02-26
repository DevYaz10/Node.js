//$ a library that is used to work with the file system
import fs from "fs";
import fsPromises from "fs/promises"; // this is the promise version of fs

//# Read file - callback
/*
fs.readFile("test.txt", "utf-8", (err, data) => {
  if (err) console.log(err);
  console.log(data);
});
*/

//# Read file - promise
/*
fsPromises.readFile("test.txt", "utf-8")
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
*/

//# Read file - async/await
/*
try {
  const data = await fsPromises.readFile("test.txt", "utf-8");
  console.log(data);
} catch (err) {
  console.log(err);
}
*/
//$ all of these above do the same job and all of them are async

//# Read file - sync
/*
try {
  const data = fs.readFileSync("test.txt", "utf-8");
  console.log(data);
} catch (err) {
  console.log(err);
}
*/



//# Write file - callback
/*
const data = String(Math.floor(Math.random() * 100) + 1);
// or you could pass it directly without the data variable
fs.writeFile("test.txt", data, (err) => {
  if (err) console.log(err);
  console.log("File written successfully");
});
*/

//# Write file - promise
/*
const data = String(Math.floor(Math.random() * 100) + 1);
fsPromises.writeFile("test.txt", data)
  .then(() => console.log("File written successfully"))
  .catch((err) => console.log(err));
*/

//# Write file - async/await
/*
try {
  const data = String(Math.floor(Math.random() * 100) + 1);
  await fsPromises.writeFile("test.txt", data)
  console.log("File written successfully")
} catch (err) {
  console.log(err);
}
*/
//$ all of these above do the same job and all of them are async

//# Write file - sync
/*
try {
  const data = String(Math.floor(Math.random() * 100) + 1);
  fs.writeFileSync("test.txt", data);
  console.log("File written successfully");
} catch (err) {
  console.log(err);
}
*/

//* for the sake of the demo, we will use the async/await version

//# Append to file - async/await
const data = String(Math.floor(Math.random() * 100) + 1);
const appendToFile = async (data) => {
  try {
    await fsPromises.appendFile("test.txt", `\n${data}`)
    console.log("File appended successfully")
  } catch (err) {
    console.log(err);
  }
}
appendToFile(data);