require("dotenv").config(); //This line is used to load environment variables from a .env file into process.env. It allows you to access environment variables defined in the .env file throughout your application.
const connectToDB = require('./src/config/database'); //This line imports the connectToDB function from the database.js file located in the src/config directory. This function is responsible for establishing a connection to the MongoDB database.
connectToDB(); //This line calls the connectToDB function to initiate the connection to the MongoDB database. It ensures that the application can interact with the database before starting the server.
const app = require("./src/app");

app.listen(3000, () => {
    console.log("Server is running on port 3000");
}) 