import server from "./src/app.ts";
import "dotenv/config";
import redisClient from "./src/redis/redisClient.ts";
import { prisma } from "./src/libs/prisma.ts";

const PORT = Number(process.env.PORT) || 8000;

server.on("error", (err) => {
  console.log("error : " + err);
});

server.listen(PORT, async () => {
  console.log(`server running on port ${PORT}`);
  console.log(`dev http server http://localhost:${PORT}`);
  console.log(`dev ws server ws://localhost:${PORT}`);
  console.log(`swagger docs http://localhost:${PORT}/api-docs`);
  await redisClient.connect();
  console.log("redis connected");
  redisClient.on("error", (err) => {
    console.log("redis err : " + err);
  });
  await prisma.$connect();
  console.log("DB Connected");
});
