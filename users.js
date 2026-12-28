const express = require("express");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const {success, error} = require("./util");
const router = express.Router();
const db = require("./db");

router.post("/signin", async(req, res) => {
    const {email, password} = req.body;
    const sql = "SELECT * FROM user WHERE email =?";
    const [rows] = await db.execute(sql, [email]);

    if(rows.length == 0)
    {
        res.json(error("Inavlid Email Or Password"));
        return;
    }

    const user = rows[0];
    if(user.password === password)
    {
       const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.SECRET_KEY
);
        res.json(success({token, id:user.id, name: user.name, email :user.email}))
    }
    else{
        res.json(error("Inavlid Email Or Password"))
    }
});
module.exports = router;