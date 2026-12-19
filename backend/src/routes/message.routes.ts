import { Router } from "express";

import { ProtectedRoute } from "@/middleware/auth";
import { getMessage } from "@/controllers/message.controller";

const messageRouter = Router();

messageRouter.get("/chat/:chatId", ProtectedRoute, getMessage);

export default messageRouter;
