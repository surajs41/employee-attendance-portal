"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("attendance", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      attendanceDate: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      checkInTime: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      checkOutTime: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      totalHours: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM("NOT_CHECKED_IN", "CHECKED_IN", "CHECKED_OUT"),
        allowNull: false,
        defaultValue: "NOT_CHECKED_IN",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });

    await queryInterface.addConstraint("attendance", {
      fields: ["userId", "attendanceDate"],
      type: "unique",
      name: "uniq_attendance_user_date",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("attendance");
  },
};
