const { Command } = require("commander");
const fs = require("fs/promises");

const program = new Command();


const filePath = "./users.json";


async function readData() {
   
    try {
    const fileData = await fs.readFile(filePath,"utf-8") ; 
      return JSON.parse(fileData);

    } catch (err) {
           if(err.code === "ENOENT") return [];
           throw err;

         

           
            
    }
}


// write
async function writeData(data) {
        try {
            await fs.writeFile(filePath,JSON.stringify(data,null,2)); 


        } catch (err) {
           console.log(err);
            
        }
}

// add user

async function addUser(name) {
    try {
        let data = await readData()
            const newUser = {id:Date.now(), name:name };
            data.push(newUser);
            await writeData(data);
            console.log("user added",newUser);
            
    } catch (err) {
            console.log(err);
            
    }
}


// remove user
async function removeUser(id) {
try {
    
    let data = await readData();
    let userIndex = data.findIndex((user) => user.id === +id)
        if(userIndex === -1 ){
            console.log("user not found!");
            
        }else{
          let removedUser =   data.splice(userIndex,1)[0];
            await writeData(data);
            console.log("user removed",removedUser);
            
        }



} catch (err) {
        console.log(err);
        
} 
}
// get all

async function getAll() {
    let data = await readData();
   data.forEach(user => {
        console.log( user.id ,"|||", user.name);
        
   });
    
}


// get one
async function getOne(name) {
    let data = await readData();
    let user = data.find((user) => user.name === name)
    if(!user){
        console.log("user not found!");
        
    } else{
        console.log("user is ",user.id , user.name);
        
    }
}





// edit user

async function editUser(id,name) {
    let data = await readData();
    let user = data.find((user)=> user.id === +id) 
    if(!user){ 
        console.log("user not found!")
         return
        };
    user.name = name;
    await writeData(data);
    console.log("user after edit",user.name);
    
    
     
}

// Commander setup
program
.command("add <name>")
.description("add user to array")
.action(addUser)
program
.command("remove <id>")
.action(removeUser)
program
.command("getall")
.action(getAll);
program
.command("getuser <name>")
.action(getOne)
program
.command("edituser <id> <name>")
.action(editUser)

program.parse(process.argv);