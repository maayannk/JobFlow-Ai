const sequelize = require("../config/db");
const Job = require("./Job");
const Outreach = require("./Outreach");

const models = {
  Job,
  Outreach
};

// Execute associate methods if they exist
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

// Sync the models with the database (creates tables if they don't exist)
sequelize
  .sync({ alter: true }) // Uses alter instead of force to avoid deleting data
  .then(() => {
    console.log("Database models synchronized successfully.");
  })
  .catch((err) => {
    console.error("Failed to synchronize database models:", err);
  });

module.exports = { Job, Outreach, sequelize };
