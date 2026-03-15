const express = require("express");

const router = express.Router();

const {reserveTable} = require("../controllers/reservationController");

router.post("/",reserveTable);

module.exports = router;