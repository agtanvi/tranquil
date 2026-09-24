
const EventEmitter = require('events');
const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
  console.log(`HELLO, ${name}! WELCOME TO NODE.JS.`);
});

myEmitter.on('exit', () => {
  console.log('application closed');
});

myEmitter.emit('greet', 'TARAN');
myEmitter.emit('exit');
 