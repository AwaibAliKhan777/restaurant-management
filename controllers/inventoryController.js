const Inventory = require("../models/Inventory");

exports.getInventory = async(req,res)=>{

const items = await Inventory.find();

res.json(items);

};

exports.updateInventory = async(req,res)=>{

const item = await Inventory.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(item);

};