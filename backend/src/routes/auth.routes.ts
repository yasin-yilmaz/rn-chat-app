import { authCallback, getMe } from "@/controllers/auth.controller";
import { ProtectRoute } from "@/middleware/auth";
import { Router } from "express";

const authRouter = Router();

authRouter.get("/me", ProtectRoute, getMe);
authRouter.post("/callback", authCallback);

export default authRouter;
