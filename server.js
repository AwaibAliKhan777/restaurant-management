const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const menuRoutes  = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");
const tableRoutes = require("./routes/tableRoutes");
const reservationRoutes  = require("./routes/reservationRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");


const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running! 🔥');
});

app.use("/menu", menuRoutes);
app.use("/orders" , orderRoutes);
app.use("/tables" , tableRoutes);
app.use("/reservations" , reservationRoutes);
app.use("/inventory",inventoryRoutes);

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});