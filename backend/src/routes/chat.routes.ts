import { Router } from "express";

import { ProtectedRoute } from "@/middleware/auth";
import { getChats, getOrCreateChat } from "@/controllers/chat.controller";

const chatRouter = Router();

chatRouter.use(ProtectedRoute);

chatRouter.get("/", getChats);
chatRouter.post("/with/:participantId", getOrCreateChat);

export default chatRouter;
