import pg from "pg";
import config from ".";
const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.connection_string,
  connectionTimeoutMillis: 5000, // show an error instead of waiting forever
});
