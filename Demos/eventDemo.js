import { EventEmitter } from "events";

const emitter = new EventEmitter();

function greetHandler(name) {
    console.log(`hello ${name}`);
}

function goodByeHandler(name) {
    console.log(`Goodbye ${name}`);
}

//# Register event listeners
emitter.on('greet', greetHandler);
emitter.on('goodbye', goodByeHandler);

//# Emit events
emitter.emit('greet', 'John');
emitter.emit('goodbye', 'Jaxon');

//# Error handler
//? here you set up what happens when an error occurs without crashing the app
emitter.on('error', (err) => {
    console.log(`weird error occurred \n`, err);
});

//# Error simulator
//? here you emit an error event
emitter.emit('error', new Error('Something went wrong'));