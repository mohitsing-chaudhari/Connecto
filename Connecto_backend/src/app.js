const express = require("express")
const {connectDB} = require('./config/database');
const cookieParser = require('cookie-parser')
const cors = require("cors");
const app = express();

app.use(express.json());// it converts all data into json 
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));



const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const followRouter = require('./routes/follow');
const postRouter = require('./routes/post');

app.use('/',authRouter);
app.use('/',profileRouter);
app.use('/',followRouter);
app.use('/',postRouter);


connectDB().then(()=>{
    console.log("Database successfully connected");
    app.listen(5555,()=>{
        console.log("Server is successfully listening on port 5555");
    });
}).catch((err)=>{
    console.error("Database not connected",err.message);
});