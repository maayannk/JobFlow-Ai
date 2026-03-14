const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Job = sequelize.define(
  "Job",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    job_link: {
      type: DataTypes.TEXT,
    },
    location: {
      type: DataTypes.STRING,
    },
    hr_email: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: "NEW", // NEW, SKIPPED_NO_EMAIL, CONTACTED
    },
  },
  {
    tableName: "jobs",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

Job.associate = (models) => {
  Job.hasMany(models.Outreach, { foreignKey: "job_id" });
};

module.exports = Job;
