const {faker} = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();

const port = 8080;
const path = require("path");
const methodOverride= require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engin","ejs");
app.set("views", path.join(__dirname,"/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta',
  password: 'khushi23'
});

let getRandomUser = () => {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(),
    
];
};

// show count of users
app.get("/", (req,res) =>{
  let q = `SELECT count(*) from user`;
  try {
     connection.query(q, (err,result)=>{
     if(err) throw err;
     let count = result[0]["count(*)"];
     res.render("home.ejs", {count});
});
} catch (err){
     console.log(err);
     res.send("err in db");
}
});

//show data of users 

app.get("/user", (req,res) =>{
  let  q = `SELECT * FROM user`;

  try {
     connection.query(q, (err,users)=>{
     if(err) throw err;
      res.render("show.ejs", {users});
});
} catch (err){
     console.log(err);
     res.send("err in db");
}
});

//   edit username of any user

app.get("/user/:id/edit", (req,res)=>{
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id ='${id}'`;
  try {
     connection.query(q, (err,result)=>{
     if(err) throw err;
      let user = result[0];
      res.render("edit.ejs",{user});
});
} catch (err){
     console.log(err);
     res.send("err in db");
}
});




//UPDATE ROUT or username
app.patch("/user/:id/edit", (req,res)=>{
let {id} = req.params;
  let q = `SELECT * FROM user WHERE id ='${id}'`;
  let {password:formpass,username:newUsername}=req.body;

  try {
     connection.query(q, (err,result)=>{
     if(err) throw err;
      let user = result[0];
      if(formpass!=user.password){
        res.send("wrong password");
      } else{
        let q2 =`UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
        connection.query(q2,(err,result) =>{
          if(err) throw err;
          res.redirect("/user");
        });
      }
      
});
} catch (err){
     console.log(err);
     res.send("err in db");
} 
});


//delete complete rows 
app.delete("/user/:id/delete", (req,res)=>{
  let {id} =req.params;
  let q =`DELETE FROM user WHERE id ='${id}'`;
  try {
     connection.query(q, (err,result)=>{
     if(err) throw err;
     console.log(result);

});
} catch (err){
     console.log(err);
}
});

//add a new column
app.get("/user/:id/add",(req,res)=>{
     let {id} =req.params;
     res.render("info.ejs",{id});
});

app.post("/user", (req,res)=>{
     const {id,username,email,password} =req.body;
     let q =`INSERT INTO user (id, username,email,password) VALUES (?,?,?,?)`;
      try {
     connection.query(q, [id,username,email,password],(err,result)=>{
     if(err) throw err;
       res.redirect("/user");
     console.log(result);

});
} catch (err){
     console.log(err);
}


});



//delete column
app.delete("/user/:id/drop", (req,res)=>{
  let q = `ALTER TABLE user DROP COLUMN city`;
  try {
     connection.query(q, (err,result)=>{
     if(err) throw err;
     console.log(result);
     res.redirect("/user");

});
} catch (err){
     console.log(err);
}
});

app.listen(port, ()=>{
  console.log("app is listening 8080: ");
});



// try {
//      connection.query(q, [user2], (err,result)=>{
//      if(err) throw err;
//      console.log(result);

// });
// } catch (err){
//      console.log(err);
// }

// connection.end();