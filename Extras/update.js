const fs=require('fs');
fs.writeFile('example.txt', 'this is updated content', (err) => {
    if (err) throw err;
    console.log('file overwritten (update)!');  
});