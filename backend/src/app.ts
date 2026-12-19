import express from "express";

import { authRouter, chatRouter, userRouter, messageRouter } from "@/routes";
import { errorHandler } from "@/middleware/errorHandler";

import { clerkMiddleware, getAuth } from "@clerk/express";

const app = express();

app.use(express.json());

// auth middleware
app.use(clerkMiddleware());

app.use("/api/auth", authRouter);
app.use("/api/chats", chatRouter);
app.use("/api/messages", messageRouter);
app.use("/api/users", userRouter);

app.get("/health", (req, res) => {
  const { isAuthenticated, userId } = getAuth(req);

  console.log(isAuthenticated);
  console.log(userId);

  res.json({ status: "ok", message: "Server is running" });
});

// error handler must after all routes and middlewares
app.use(errorHandler);

export default app;
