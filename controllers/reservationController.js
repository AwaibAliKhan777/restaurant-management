const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

exports.reserveTable = async(req,res)=>{

const table = await Table.findById(req.body.tableId);

if(table.status !== "available"){
 return res.json({message:"Table not available"});
}

table.status = "reserved";
await table.save();

const reservation = new Reservation(req.body);

await reservation.save();

res.json(reservation);

};