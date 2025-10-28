import Role from "./Role.js";
import sequelize from "../db.js";


const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log(" All models synced successfully.");

    
    const [userRole, userCreated] = await Role.findOrCreate({
      where: { name: "user" },
    });

    const [adminRole, adminCreated] = await Role.findOrCreate({
      where: { name: "admin" },
    });

    console.log("Roles ensured: user and admin");
  } catch (err) {
    console.error("Error syncing models:", err);
  }
};

export default syncDatabase;
