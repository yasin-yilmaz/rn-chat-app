import { Router } from "express";

import { ProtectedRoute } from "@/middleware/auth";
import { authCallback, getMe } from "@/controllers/auth.controller";

const authRouter = Router();

authRouter.get("/me", ProtectedRoute, getMe);
authRouter.post("/callback", authCallback);

export default authRouter;
