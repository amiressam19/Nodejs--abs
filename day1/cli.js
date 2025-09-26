const { userInfo } = require("os");

const fs = require("fs").promises

const [, , action ,param,param2] = process.argv;
const filePath = "./users.json";

async function addUser(name) {
   let data = [];
   try{
     const fileData = await fs.readFile(filePath , "utf-8");
    data = JSON.parse(fileData);
   } catch(err){
    if (err.code !== "ENOENT") throw err;
   }
   

   const newUser = {Id: Date.now() , Name:name}
    data.push(newUser);
    await fs.writeFile(filePath, JSON.stringify(data,null,2))
    console.log("user added");
    

}

// remove

async function removeUser(id){
    try{

    
   let fileData = await fs.readFile(filePath,"utf-8");
    data = JSON.parse(fileData);
    const userIndex = data.findIndex((user) => user.Id === +id)
    if(userIndex === -1){
        console.log("user not found");
        return;
        
    }   else{
      const removedUser = data.splice(userIndex , 1)[0];
        await fs.writeFile(filePath,JSON.stringify(data,null ,2));
        console.log("user removed is" , removedUser);
        
    }

    } catch(err){
        console.log(err);
        
    }

  
}  

// get all users

async function getall(){
    try{

    const fileData = await fs.readFile(filePath,"utf-8");
    data = JSON.parse(fileData);
        if(data.length == 0){
            console.log("users is empty!");
            
        }else{
            data.forEach(user=> {
                console.log(user.Id ,"//", user.Name );
                   
            });
        }



    } catch(err){
        console.log(err);
        
    }
}


// get one 

async function getOne(id) {
    try{

        const fileData = await fs.readFile(filePath,"utf-8");
        data = JSON.parse(fileData);

    const user = data.find((user)=> user.Id == +id);
        if(!user){
            console.log("user not found");
            
        }else{
            console.log("user is", user.Id ,"||||", user.Name);
            
        }
    




    }  catch(err){
        console.log(err);
        
    }  
}


// edit user

async function editUser(id,name) {
    try {
      const fileData = await fs.readFile(filePath,"utf-8");
        data = JSON.parse(fileData);
        const user = data.find((user)=> user.Id === +id)
        if(!user){
            console.log("user not found!");
            
        }else{
            user.Name = name;
            await fs.writeFile(filePath,JSON.stringify(data,null,2))
            console.log("username after edit", user.Name);
            
        }



    } catch (err) {
        console.log(err);
          
    }  
}





switch (action) {
    case "add":
       addUser(param)
       
        break;
        case "remove":
        removeUser(param)
            break;
        case "getAll":
            getall()
            break;   
         case "getOne":
            getOne(param)
            break;   
            case "editUser":
                editUser(param,param2) 
                break;

    default:
        break;
}


// import fs from "fs/promises";
// const fs = require("fs").promises;

// const [, , action, name] = process.argv;
// const filePath = "./users.json";

// async function addUser(name) {
//   let data = [];
//   try {
//     const fileData = await fs.readFile(filePath, "utf-8");
//     data = JSON.parse(fileData);
//   } catch (err) {
//     if (err.code !== "ENOENT") throw err;
//   }

//   const newUser = { Id: Date.now(), Name: name };
//   data.push(newUser);

//   await fs.writeFile(filePath, JSON.stringify(data, null, 2));
//   console.log("✅ User added:", newUser);
// }

// async function main() {
//   switch (action) {
//     case "add":
//       await addUser(name);
//       break;
//     default:
//       console.log("❌ Unknown action");
//   }
// }

// main();
