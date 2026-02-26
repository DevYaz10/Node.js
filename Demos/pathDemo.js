//$ a library that is used to work with file paths 
import path, {dirname} from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const filePath = __dirname;

//# basename
//? returns the last part of the path
console.log(path.basename(filePath));

//# dirname
//? returns the directory name of the path
console.log(path.dirname(filePath));

//# extname
//? returns the extension of the path
console.log(path.extname(filePath));

//$ this one is cool
//? it gives information about the path
console.log(path.parse(filePath));

//# join
//? joins paths
console.log(path.join(__dirname, "dir1","..", "dir2", "test.txt"));

//# resolve
//? resolves paths (takes the absolute path)
console.log(path.resolve("dir1","..", "dir2", "test.txt"));
//$ both of the above gives the absolute path 
