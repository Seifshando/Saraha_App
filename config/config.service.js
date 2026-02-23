import { resolve } from "node:path";
import { config } from "dotenv";

export const NODE_ENV = process.env.NODE_ENV;
console.log({ NODE_ENV });

// a way 1 to connection in dev&&prod

// if (NODE_ENV == "development") {
//     config({path:resolve("./config/.env.development")});
// }else if(NODE_ENV == "production"){
//     config({path:resolve("./config/.env.production")});
// }

// a way 2 to connection in dev&&prod

const envPaths = {
  development: "./config/.env.development",
  production: "./config/.env.production",
};

config({ path: resolve(`${envPaths[NODE_ENV]}`) });
//

export const PORT = process.env.PORT ?? 5000;
export const DB_URI = process.env.DB_URI;
export const ENV_BINARY = process.env.ENV_BINARY;
export const USER_TOKEN_SECRET_KEY = process.env.USER_TOKEN_SECRET_KEY;
export const SYSTEM_TOKEN_SECRET_KEY = process.env.SYSTEM_TOKEN_SECRET_KEY;
export const SALT_ROUND = Number(process.env.SALT_ROUND);
