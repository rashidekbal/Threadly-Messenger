import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";
import authRouter from "./routes/auth.ts";
import errorHandler from "./middlewares/errorHandler.ts";

const app = express();

const server = http.createServer(app);

const socket = new Server(server, {
  cors: {
    origin: "*",
  },
  transports: ["websocket", "polling"],
});

app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "16kb" }));
app.use(express.static("public"));

app.use("/api/v1/auth", authRouter);

app.use(errorHandler);

export default server;
