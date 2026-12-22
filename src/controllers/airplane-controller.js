const { AirplaneService } = require("../services");

async function createAirplane(req, res) {
  try {
    const airplane = await AirplaneService.createAirplane(req.body);
    return res.status(201).json({
      data: airplane,
      success: true,
      message: "Successfully created a airplane",
      err: {},
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      data: {},
      success: false,
      message: "Not able to create a airplane",
      err: error,
    });
  }
}

module.exports = {
  createAirplane,
};
