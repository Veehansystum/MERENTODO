const express = require('express');
const app =express();
require('dotenv').config();
require('./Models/db')
const TaskRouter = require('./Routes/TaskRouter');
const bodyParser = require('body-parser');
const cors = require('cors');

const PORT = process.env.PORT || 6060;

app.get('/',(req,res)=>{
    res.send('Helooo from server ')
})
app.use(cors());
app.use(bodyParser.json());
app.use('/tasks',TaskRouter)

app.listen(PORT,()=>{
    console.log(`Server is runing on PORT=${PORT}`)
})