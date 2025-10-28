import { Sequelize } from "sequelize";
import dotenv from 'dotenv'

dotenv.config();

//connect to psql using sequelize

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: true,
})

export default sequelize;