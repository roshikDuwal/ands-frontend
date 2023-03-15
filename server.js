require("dotenv").config();
const express = require("express");
const app = express();
const router = require("./router")
const cors= require("cors");
const path = require("path")

const port = process.env.PORT|| 8006;

//middleware
app.use(cors());
app.use(express.json());
// app.use(express.static(path.join(__dirname,"./client/build")));

//routes
app.use(router);

// app.use('*',function(req,res){
//     res.sendFile(path.join(__dirname,"./client/build/index.html"))
// })


app.listen(port, () => {
    console.log(`server at http://localhost:${port}`);
})
