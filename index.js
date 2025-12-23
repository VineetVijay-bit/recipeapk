const express = require('express');
const app = express();
const PORT = 8000;
const cors = require('cors');
const dotenv = require('dotenv').config();
require('./config/db');
const userRoute = require('./routes/userRoute');
const recipeRoute = require('./routes/recipeRoute');
app.use(express.json());
app.use(cors());

app.get('/', (req , res)=>{
    res.send("Hello world");    
});

app.use('/api/users', userRoute);
app.use('/api/recipe', recipeRoute);


app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`);
});