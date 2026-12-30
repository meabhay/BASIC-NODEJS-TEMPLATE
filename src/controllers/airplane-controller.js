const { StatusCodes } = require("http-status-codes");
const { AirplaneService } = require("../services");
const { ErrorResponse, SuccessResponse } = require("./../utils/common")

async function createAirplane(req, res) {
  try {
    const airplane = await AirplaneService.createAirplane(req.body);
    SuccessResponse.message = "Successfully created a airplane";
    SuccessResponse.data = airplane;
    return res.status(StatusCodes.CREATED).json(SuccessResponse);
  } catch (error) {
    
    ErrorResponse.message = "Not able to create a airplane";
    ErrorResponse.error = error;
    return res.status(error.statusCode).json(ErrorResponse);
  }
}

module.exports = {
  createAirplane,
};
