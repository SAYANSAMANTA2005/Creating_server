console.log("sayan");

// index.js
require('dotenv').config()
// or import 'dotenv/config' // for esm


const express = require('express')//import express from 'express';
/*

this line is used to import the express module and assign it to the variable express.
 Express is a web application framework for Node.js
  that simplifies the process of building web applications and APIs.
   By requiring the express module, you can create an instance of an Express application
    and use its features to handle HTTP requests, define routes, and manage middleware.
    */

const app = express()
const port = 3001

app.get('/', (req, res) => {//GET REQUEST
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send("sayan_roy_");
})

app.get('/login',(req,res)=>{
    res.send("<h1>Login Page</h1>");
})
app.get('/youtube',(req,res)=>{
    res.send("<h2>Youtube Grow With Sayan</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
