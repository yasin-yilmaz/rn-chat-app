import app from "@/app";
import { env } from "@/config/env.config";
import { connectDB } from "@/config/database.config";

connectDB()
  .then(() => {
    app.listen(env.PORT, () =>
      console.log(`Server is running on http://localhost:${env.PORT}`),
    );
  })
  .catch((error) => {
    console.error(
      "failed to start: ",
      error instanceof Error ? error.message : "Unknown error",
    );
    process.exit(1);
  });
