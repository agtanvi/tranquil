// const fs=require('fs');
// fs.appendFile('example.txt', 'this is appended content', (err) => {
//     if (err) throw err;
//     console.log('file updated (appended)!');
// });



const fs=require('fs');
fs.unlink('example.txt', (err) => {
    if (err) throw err;
    console.log('file deleted!');
});