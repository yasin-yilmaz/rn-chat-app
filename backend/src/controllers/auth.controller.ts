import { clerkClient, getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

import { User } from "@/models/User.model";

import type { TAuthRequest } from "@/middleware/auth";

export const getMe = async (
  req: TAuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500);
    next(error);
  }

  // TODO: Add next function
};

export const authCallback = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId: clerkId } = getAuth(req);

    if (!clerkId) {
      return res.status(401).json({ message: "Unautorized" });
    }

    let user = await User.findOne({ clerkId });

    if (!user) {
      // get user info from clerk and save to DB

      const clerkUser = await clerkClient.users.getUser(clerkId);

      user = await User.create({
        clerkId,
        name: clerkUser.fullName || "",
        email: clerkUser.emailAddresses[0]?.emailAddress || "",
        avatar: clerkUser.imageUrl,
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500);
    next(error);
  }
};
