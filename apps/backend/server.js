import server from "./src/app.js";
import "dotenv/config";
import redisClient from "./src/redis/redisClient.js";
import { prisma } from "./src/libs/prisma.js";

const PORT = process.env.PORT;
server.listen(PORT ? PORT : 8000, async (err) => {
  if (!err) {
    console.log(`server running on port ${PORT}`);
    console.log(`dev http server http://localhost:${PORT}`);
    console.log(`dev ws server ws://localhost:${PORT}`);
    await redisClient.connect();
    console.log("redis connected");
    redisClient.on("error", (err) => {
      console.log("redis err : " + err);
    });
    await prisma.$connect();
    console.log("DB Connected");
  } else {
    console.log("error : " + err);
  }
});
