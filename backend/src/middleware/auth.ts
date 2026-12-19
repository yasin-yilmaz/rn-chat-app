import type { Request, Response, NextFunction } from "express";

import { getAuth, requireAuth } from "@clerk/express";

import { User } from "@/models/User.model";

export type TAuthRequest = Request & { userId?: string };

export const ProtectRoute = [
  requireAuth(),
  async (req: TAuthRequest, res: Response, next: NextFunction) => {
    try {
      const { isAuthenticated, userId: clerkId } = getAuth(req);
      if (!clerkId || !isAuthenticated) {
        return res
          .status(401)
          .json({ message: "Unautohorized: Invalid token" });
      }

      const user = await User.findOne({ clerkId });

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      req.userId = user._id.toString();

      next();
    } catch (error) {
      console.log(
        `Error in protected route: ${error instanceof Error ? error.message : "Unknown Error"}`,
      );
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
];
