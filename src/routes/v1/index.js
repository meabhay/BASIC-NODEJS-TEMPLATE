const express = require("express");
const router = express.Router();
const {infoController} = require("./../../controllers");
const airplaneRoutes = require("./airplane-routes");

router.use("/airplanes", airplaneRoutes);

router.get("/info", infoController);

module.exports = router;