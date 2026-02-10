import app from "./app.js";
import { testConnection, sql } from "./data/database.js";

const port = 3000;

(async () => {
  try {
    await testConnection();

    //start server
    app.listen(port, () => {
      console.log(`Server is ready and listening port ${port}`);
    });

  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
})()

process.on("SIGINT", async () => {
  console.log("Closing databse");
  await sql.end();
  process.exit(0);
})