const express= require("express");
const dotenv = require("dotenv");
dotenv.config();

const userRouter = require('./users');

const {success, error} = require('./util');
const app = express();

app.use(express.json());
app.use("/users", userRouter);

app.use((err, req, res, next) => 
{
    console.log("ERROR :",err);
    res.json(error(err.message));
});

app.listen(process.env.PORT, (err) => 
{
    console.log(`Server Started At Port ${process.env.PORT}`);
})