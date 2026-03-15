const Order = require("../models/Order");
const Menu = require("../models/Menu");

exports.placeOrder = async(req,res)=>{

const {tableId,items} = req.body;

let total = 0;

for(let item of items){

const menuItem = await Menu.findById(item.menuItem);

total += menuItem.price * item.quantity;

}

const order = new Order({
tableId,
items,
totalPrice:total
});

await order.save();

res.json(order);

};