require("dotenv").config();  // to use .env file and access the data from .env file using process.env
let express = require("express");
let cors = require ("cors")
let bookingRoutes = require ("./routes/bookingRoutes")  //path 

let app = express();  //to start the server
app.use(cors());
app.use(express.json());  //convert to json to javascript

app.use("/", bookingRoutes); // to call watchman ghar 


let PORT = process.env.PORT || 9000;  // to use port from .env file and if not available then use 9000
app.listen(PORT, ()=> {
    console.log("Server running on port" +PORT);
});






// Port madhe render hoil and url madhe aapn swtha bharu 

// server - routes - controller - model 
//client-->watchman house (bookingRoutes.js) then asks the watchman (router) --> manager house (bookingController.js) then asks the manager (addController) --> majdoor house (bookingModel.js) then calls the majdoor (add).