const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

// We don't import Job here to avoid circular dependencies; relationships are handled in index.js
const Outreach = sequelize.define(
  "Outreach",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    job_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    email_sent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    followup_sent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    response: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "outreach",
    timestamps: false,
  }
);

Outreach.associate = (models) => {
  Outreach.belongsTo(models.Job, { foreignKey: "job_id" });
};

module.exports = Outreach;
