const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  tableId:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Table"
  },

  items:[
    {
      menuItem:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Menu"
      },
      quantity:Number
    }
  ],

  totalPrice:Number,

  status:{
    type:String,
    default:"preparing"
  }

});

module.exports = mongoose.model("Order",orderSchema);