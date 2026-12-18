import express from "express";
import { authRouter, chatRouter, userRouter, messageRouter } from "@/routes";

const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/chats", chatRouter);
app.use("/api/messages", messageRouter);
app.use("/api/users", userRouter);

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

export default app;
