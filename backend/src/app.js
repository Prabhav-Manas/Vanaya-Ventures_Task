const express=require('express');
const cors=require('cors');

const env = require("./config/env");

const apiRoutes = require("./routes");

const app=express();

const corsOptions={
    origin:[env.FRONTEND_URL || 'http://localhost:5173'],
    methods:["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
    allowedHeaders:[
        "Content-Type",
        "Authorization",
        "X-Requested-With",
        "Accept",
        "Origin"
    ],
    credentials:true
}

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api", apiRoutes);

module.exports=app;