const express = require("express");
const path = require('path'); 
const connectDB = require("./config/db");
const routes = require("./routes/courseRoutes");

const app = express(); 
let port = 3000;

connectDB();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/", routes);

app.listen(port, () => {
    console.log(`Server is running at port ${port} ....`);
});