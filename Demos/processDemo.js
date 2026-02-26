//$ process help us make CLIs (Command Line Interfaces)

//# argv
console.log(process.argv);
console.log(process.argv[2]);
//* type in the terminal something like: node processDemo.js import -v
//? after the code runs it will grab the 3rd argument

//# env
console.log(process.env);

//$ you can do silly stuff with process like:
process.on('exit', () => {
    console.log('this code is about to exit');
});

//# exit()
//? this is a method that exits the process before any other code runs
process.exit(0);
console.log("hello"); //! won't run



//$ there is many more properties and methods in the process object but you get the idea search it yourself dude