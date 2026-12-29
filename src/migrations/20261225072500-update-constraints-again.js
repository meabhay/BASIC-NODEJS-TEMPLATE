"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Change modelNumber constraint
    await queryInterface.changeColumn("Airplanes", "modelNumber", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    // Change capacity constraint
    await queryInterface.changeColumn("Airplanes", "capacity", {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    // Revert modelNumber constraint
    await queryInterface.changeColumn("Airplanes", "modelNumber", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    // Revert capacity constraint
    await queryInterface.changeColumn("Airplanes", "capacity", {
      type: Sequelize.INTEGER,
      allowNull: true,
      defaultValue: null,
    });
  },
};
