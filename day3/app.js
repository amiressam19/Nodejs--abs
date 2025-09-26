
const express = require("express");


const app = express();
const port = 5000;
const router = require("./routes/todos");

// app.use(express.json());

// use router
app.use("/todos", router);

app.use("/",(req,res) => {
 
})
app.use("/:id",(req,res) => {
  
})



app.listen(port , () => {
    console.log(`app work in port ${port}`);
    
})