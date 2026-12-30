"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    // Change capacity constraint
    await queryInterface.changeColumn("Airplanes", "capacity", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        max:1000,
      }
    });
  },

   async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Airplanes');
  }
};
