const express = require("express");
const bodyParser = require("body-parser");
const app = express();

// const pumpkinData = require("./data/pumpkin.json");
// const broccoliData = require("./data/broccoli.json");
const nodejsData = require("./data/nodejs.json");

 //app.use(bodyParser.json());
 app.use(express.json());

// app.get("/", (request, response) => {
//     const randomIndex = Math.floor(Math.random() * pumpkinData.Categories["Pumpkin Drinks"].length);
//     const randomDrinkRecipe =  pumpkinData.Categories["Pumpkin Drinks"][randomIndex];
   
//     response.status(200).json({randomDrinkRecipe});
// });

// app.get("/pumpkin", (request, response) => {


//     response.status(200).json({message: "Got pumpkin?"});
// });


// app.post("/pumpkin", (request, response) => {
//     console.log(request.body);

//      if(request.body.username !== "admin" || request.body.password !== "1234") {
//         response.status(200).json({broccoliData});
//     } else {
//         response.status(200).json({pumpkinData});
//     }
// });

app.post("/rke143", (request, response) => {
    console.log(request.body);

    if (request.body.username !== "rke" || request.body.password !== "143") {
        response.status(200).json({message: "invalid credentials"});
    } else {
        response.status(200).json({nodejsData});
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000.");

});