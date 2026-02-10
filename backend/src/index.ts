import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { Server } from "socket.io";
import type { Server as HTTPServer } from "node:http";
import { getTranslation } from "./translation";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const httpServer = serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);

const io = new Server(httpServer as HTTPServer, {
  cors: {
    origin: ["http://localhost:5173"],
    methods: ["GET", "PUT", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("request_translation", (data) => {
    console.log("Translation request", data);
    const translation = getTranslation(data.original);

    socket.emit("translation", translation);
  });
});
