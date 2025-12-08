
// importing express module
const express = require('express');

// create instance of express
const app = express();

// import routes
const route = require('./routes');
const { default: mongoose } = require('mongoose');

// middlware to pass the json
app.use(express.json());

const cors = require('cors');
app.use(cors());

// ⭐ Load environment variables
require('dotenv').config();

// Defining routes for url paths
app.use('/api/v1/products', route);

// start the server and listen on port 5000
app.listen(process.env.PORT, () => {
    console.log('Server is running on http://localhost:7000');
}) ;

// const MONGO_URL = "mongodb+srv://simhadris382_db_user:5NEQvifiaG9RJIet@cluster0.grixn3w.mongodb.net/?appName=Cluster0";

mongoose.connect(process.env.MONGO_URL)
        .then(() =>console.log("MongoDb connected "))
        .catch(err => console.log("error"));
        