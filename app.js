const express = require("express");
const path = require('path'); // Brought to the top for cleanliness
const connectDB = require("./config/db");
const routes = require("./routes/courseRoutes");

const app = express(); // 1. CRITICAL: Initialize app FIRST
let port = 3000;

// Connect to Database
connectDB();

// 2. Middlewares (Now app exists, so this will work perfectly)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. View Engine Setup
app.set("view engine", "ejs");

// 4. Routes Setup
app.use("/", routes);

// 5. Start Server
app.listen(port, () => {
    console.log(`Server is running at port ${port} ....`);
});