const express = require('express')
const app = express () 
const reginstrationController = require('./controllers/registrationController')
app.use(express.json())


app.post("/registration",reginstrationController)

const PORT = 5000 

app.listen(5000, ()=>{
    console.log("server is running on port",PORT);
    
})