const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema({
    tableNumber : Number,
    capacity : Number,
    status :{
        type:String,
        default : "available"
    }
});

module.exports = mongoose.model("Table" , tableSchema);