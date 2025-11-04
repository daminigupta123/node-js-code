let fs=require('fs')
fs.writeFileSync('index.txt',"Hello World")
 let data=fs.readFileSync("index.txt")
 console.log(data.toString());
  fs.appendFileSync("index.txt","")
//   fs.unlinkSync("index.txt")