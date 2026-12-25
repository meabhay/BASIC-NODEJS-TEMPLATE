This is a base node js project template, which anyone can use as it has been prepared, by keeping some of the most important code principles and project management recommendations. Feel free to change anything. 


The `src` folder contains the application's source code. Tests can be kept in a separate test folder.

### Source folder structure

- `src/index.js` -> Creates and configures the Express application, registers middleware and routes, and starts the server.
- `src/config` -> Holds application and library configuration, such as the server port, database settings, and logger setup.
- `src/routes` -> Defines API endpoints and connects each endpoint to its middleware and controller. Versioned routes are grouped in folders such as `routes/v1`.
- `src/middlewares` -> Holds request-processing functions that run before controllers, such as validation and authentication.
- `src/controllers` -> Handles HTTP requests and responses. Controllers read request data, call the service layer, and shape the response status and body.
- `src/services` -> Contains business logic and coordinates work between controllers and repositories.
- `src/repositories` -> Handles database access, using the models and ORM to create, read, update, and delete records.
- `src/models` -> Defines the application's data models and how they map to database tables.
- `src/migrations` -> Contains versioned changes to the database schema.
- `src/seeders` -> Contains scripts for inserting initial or sample data into the database.
- `src/utils` -> Holds shared helper functions and utilities used across the application.

A typical request flows through `routes` and `middlewares` to a `controller`. The controller calls a `service` for business logic, and the service uses a `repository` to access the database. The result then returns through the service to the controller, which sends the HTTP response.

### Setup the project

 - Download this template from github and open it in your favourite text editor. 
 - Go inside the folder path and execute the following command:
  ```
  npm install
  ```
 - In the root directory create a `.env` file and add the following env variables
    ```
        PORT=<port number of your choice>
    ```
    ex: 
    ```
        PORT=3000
    ```
 - go inside the `src` folder and execute the following command:
    ```
      npx sequelize init
    ```
 - By executing the above command you will get migrations and seeders folder along with a config.json inside the config folder. 
 - If you're setting up your development environment, then write the username of your db, password of your db and in dialect mention whatever db you are using for ex: mysql, mariadb etc
 - If you're setting up test or prod environment, make sure you also replace the host with the hosted db url.

 - To run the server execute
 ```
 npm run dev
 ```