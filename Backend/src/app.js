const express = require("express");
const cookieParser = require("cookie-parser");

const app = express(); //This express have only two tasks first one is to initiate a server or create a instance of server and second one is to use the middleware, routes, apis that we create.

app.use(express.json()); //which allows us to read data in req.body
app.use(cookieParser());

/* require all the routes here */
const authRouter = require("./routes/auth.routes"); //This line imports the authRouter from the auth.routes.js file located in the routes directory. The authRouter is responsible for handling authentication-related routes and endpoints.

/* using all the routes here */
app.use("/api/auth", authRouter);

module.exports = app;

