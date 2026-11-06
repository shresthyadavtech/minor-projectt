const mongoose = require('mongoose');
const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const url = "mongodb+srv://shresthh53_db_user:shresth9125@cluster0.lkzszgp.mongodb.net"/api




// asynchronous function - returns Promise object
mongoose.connect(url)
    .then((result) => {
        console.log('database connected');
    })
    .catch((err) => {
        console.log(err);
    });
