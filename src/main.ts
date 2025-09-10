import "dotenv/config";
import mongoose from "mongoose";
import { app } from "./app.ts";
import { connectDB } from "./db/connection.ts";

const startServer = async (): Promise<void> => {

  try {
    await connectDB();

    app.on("error", (err) => {
      console.log("Error ", err);
    });

    app.get("/", (_, res) => {
      res.send("Hello world");
    });

    const port = process.env.PORT || 3000;
    const server = app.listen(port, () => {
      console.log(`Server is listening on http://localhost:${port}`);
    });

    const gracefullShutdown = async (): Promise<void> => {
      try {
        await mongoose.connection.close();
        server.close(() => {
          console.log("Server has been shut down successfully");
          process.exit(0);
        });
      } catch (err) {
        console.log("Error while shutting down server ", err);
        process.exit(1);
      }
    }

    process.on("SIGINT", gracefullShutdown);
    process.on("SIGTERM", gracefullShutdown);
  } catch (err) {
    console.log("Connection failed ", err);
  }
}

startServer();