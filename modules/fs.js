const { error } = require('console');
const fs = require('fs');
const { isDataView } = require('util/types');

// Create text file
// 1.writeFile() // 2.writeFileSync()
const fileName = 'demo.txt';
fs.writeFile(fileName,'Hello, this file creating file using fileWrite()',(err) => {
    if(err) throw err;
    console.log('file write successfully')
});
fs.writeFileSync('demo1.txt','Hello this creating file using filesync')
console.log('file write')

// Read file
// 1.readFile() // 2. readFileSync()
function readFile(){
    fs.readFile(fileName,'utf-8',(err,data) =>{
        if(err) throw err;
        console.log(data)
    })
} 
const data = fs.readFileSync('demo1.txt','utf-8');
console.log(data);
readFile();

//append new content
fs.appendFile('demo2.txt','\nths new added content\nhello welcome',(err) =>{
    if(err)throw err;
    console.log("applied successfully")
})
//delete file
fs.unlink(fileName,(err)=>{
    if(err) throw err;
    console.log('file deleted')
})