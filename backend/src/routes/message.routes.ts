import { Router } from "express";

import { ProtectedRoute } from "@/middleware/auth";

const messageRouter = Router();

messageRouter.get("/chat/:chatId", ProtectedRoute);

export default messageRouter;
