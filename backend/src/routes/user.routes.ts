import { Router } from "express";

import { ProtectedRoute } from "@/middleware/auth";
import { getUser } from "@/controllers/user.controller";

const userRouter = Router();

userRouter.get("/", ProtectedRoute, getUser);

export default userRouter;
