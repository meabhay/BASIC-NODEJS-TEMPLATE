const { StatusCodes } = require("http-status-codes");
const { AirplaneRepository } = require("../repositories"); 
const { AppError } = require("./../utils/errors") 

const airplaneRepository = new AirplaneRepository();

async function createAirplane(data) {
  try {
    const airplane = await airplaneRepository.create(data);
    return airplane;
  } catch (error) {
    
    if(error.name == "SequelizeValidationError"){
      let explanation = [];
      //we are always getting an array of objects of multiple failed validation
      error.errors.forEach((err) => {
        explanation.push(err.message);
        
      });
      console.log(explanation);
      throw new AppError('Cannot create a new Airplane Object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
    throw new AppError('Cannot create a new Airplane Object', StatusCodes.INTERNAL_SERVER_ERROR);
  }
}   
module.exports = {
  createAirplane,
};