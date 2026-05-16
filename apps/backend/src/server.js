import "dotenv/config";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT || 5000);
const app = createApp();

await connectDatabase();

app.listen(port, () => {
  console.log(`Zodiac Uniform API listening on port ${port}`);
});
