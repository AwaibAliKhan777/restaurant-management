const Table = require("../models/Table");

exports.getTables = async(req,res)=>{

const tables = await Table.find();

res.json(tables);

};

exports.addTable = async(req,res)=>{

const table = new Table(req.body);

await table.save();

res.json(table);

};