const express = require("express");
const app = express();
const {serverConfig, logger} = require("./config");
const apiRoutes = require("./routes");


//parse incoming request body for json data
app.use(express.json());
//parse incoming request body for urlencoded data(html form data)
app.use(express.urlencoded({extended: true}));

app.use("/api", apiRoutes);

app.listen(serverConfig.PORT, ()=>{
    console.log(`Server is running at PORT ${serverConfig.PORT}`);
    logger.info("Succesfully started the server", {});
})