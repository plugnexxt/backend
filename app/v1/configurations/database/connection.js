import { Sequelize } from "sequelize";
import logger from "../../../logger.js";
import {
  DATABASE_HOST,
  DATABASE_NAME,
  DB_PASSWORD,
  DB_USERNAME,
  DATABASE_DIALECT,
  DATABASE_PORT
} from "../../../environment.js";



const sequelize = new Sequelize(DATABASE_NAME, DB_USERNAME, DB_PASSWORD, {
  host: DATABASE_HOST,
  dialect: DATABASE_DIALECT,
  port: DATABASE_PORT,
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});
sequelize
  .authenticate()
  .then(() => {
    logger.logger.info("Connection has been established successfully.");
  })
  .catch((error) => {
    logger.logger.info(error,"Unable to connect to the database: ");
  });


export default sequelize;
