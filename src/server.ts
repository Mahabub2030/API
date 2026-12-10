import app from "./app";
import config from "./config";
import { pool } from "./config/db";
import { initDatabase } from "./config/initDb";

const startServer = async () => {
  try {
    const time = await pool.query("SELECT NOW()");
    console.log("Database connected successfully on: ", time.rows[0].now);

    await initDatabase(); // wait for the tables before starting

    app.listen(config.port, () => {
      console.log(`Server Listening on PORT: ${config.port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1); // stop if startup fails
  }
};

startServer();
