const Menu = require("../models/Menu");

exports.getMenu = async (req,res)=>{

const menu = await Menu.find();

res.json(menu);

};

exports.addMenuItem = async (req,res)=>{

const newItem = new Menu(req.body);

await newItem.save();

res.json(newItem);

};