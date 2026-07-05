import dotenv from "dotenv";
dotenv.config();

const NODE_ENV = process.env.NODE_ENV ;
const PORT = parseInt(process.env.PORT);
const CORS_ORIGINS = process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",")  : [];
const DATABASE_DIALECT = process.env.DATABASE_DIALECT;
const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DATABASE_HOST = process.env.DATABASE_HOST;
const DATABASE_PORT = parseInt(process.env.DATABASE_PORT);
const DATABASE_NAME = process.env.DATABASE_NAME;
const LOGGING_LEVEL = process.env.LOGGING_LEVEL;
const CLOUD_EXECUTION = process.env.CLOUD_EXECUTION === 'true';
const jwt_key=process.env.jwt_key;
const CSP_POLICY = process.env.CSP_POLICY;
export {
  NODE_ENV,
  PORT,
  CORS_ORIGINS,
  DATABASE_DIALECT,
  DB_USERNAME,
  DB_PASSWORD,
  DATABASE_HOST,
  DATABASE_PORT,
  DATABASE_NAME,
  LOGGING_LEVEL,
  CLOUD_EXECUTION,
  jwt_key,
  CSP_POLICY
};
