const eventEmiter=require("node:events")
const event= new eventEmiter()
const path =require("node:path")
const fs=require("node:fs")
const os =require("node:os")
const questionNumber=(question)=>{
  console.log(  `\n===== Question ${question} =====\n`)

} 
/*                                                   */
//1
questionNumber(1)
function logPath() {
  console.log({
    File:__filename,
    Dir:__dirname
  })}
logPath();
//2
questionNumber(2)
function filename (filePath){
    return path.basename(filePath)
}
console.log(filename("/user/files/report.pdf"))
//3
questionNumber(3)
let namePath = (getPath)=>{
return path.join(getPath.dir,getPath.name+getPath.ext)
}
let inputPath = { dir: "/folder", name: "app",ext: ".js" };
console.log(namePath(inputPath))
//4
questionNumber(4)
let fileEx=(filePath)=>{
  return path.extname(inputPath2)
}
 let inputPath2="/docs/readme.md"
 console.log(fileEx())

//5
questionNumber(5)
let fileParse=(Input3)=>{
    return{
        Name:path.parse(Input3).name,
        Ext:path.parse(Input3).ext
    }
}
let Input3="home/app/main.js"
console.log(fileParse(Input3));

//6 
questionNumber(6)
let checkAbsoluet=(path0)=>{
return path.isAbsolute(path0)
}
console.log(checkAbsoluet("/home/user/file.txt"))
//7
questionNumber(7)
let segment=["src","components", "App.js"]
let joinSegment=(segment)=>{
    return path.join(...segment)
}
console.log(joinSegment(segment));
//8 
 questionNumber(8)

let realativePath=(filepath)=>{
    return path.resolve(filepath)
}
console.log(realativePath("./index.js"))
//9
questionNumber(9)
let joinPath=(input1,input2)=>{
   return path.join(input1,input2)

}
console.log(joinPath("/folder1", "folder2/file.txt"))
//10
setTimeout(() => {
  questionNumber(10)
  let deletedFile= (curntPath)=>{
        fs.unlink(curntPath,(err)=>{
            if(err){
                console.error(` ${path.basename(curntPath)} is delete`)
                return;
                 
            }     
    })
}
deletedFile("path/to/file.txt")
}, 1000);


//11
questionNumber(11)
let filePath ="./mohmed.pdf"
let createdFile=(filePath)=>{
  

  try{
    fs.writeFileSync(filePath,"",)
    console.log("file created Success");
    return;
 
  }
  catch(err){
      console.log("file is not defined");
 
  }

}
createdFile(filePath)
//12
questionNumber(12)
event.on("start",()=>{
  console.log("Welcom Event Trigger");
  
})
event.emit("start")
//13
questionNumber(13)
let username="Ahmed"
event.on("login",(username)=>{
  console.log("user login "+ username);
  
})
event.emit("login",username)
//14
questionNumber(14)

let content = fs.readFileSync("D:\\Mohamed Ebrahim-c45 Mon&Thurs 5pm(online)-Assignment2-01003514555.js\\notes.txt", "utf-8");
console.log("the file content =>"+ content);
 
//15
setTimeout(() => {
  questionNumber(15)
let=pathFile="./async.txt"
let=content="Async save"
fs.writeFile(pathFile,content,(err)=>{
  if (err){console.log(err)}
  else{console.log("file writen succesfuly")}

})

},);

16//
questionNumber(16)
filePath="D:\\Assignment1\\notes.txt"
if(fs.existsSync(filePath)){ console.log(true)}
else{
  console.log(`${filePath} is not found`);
}
17//
questionNumber(17)
let getOSandArch=()=>{console.log({
platform:os.platform(),
Arch:os.arch()
})
}
getOSandArch()

