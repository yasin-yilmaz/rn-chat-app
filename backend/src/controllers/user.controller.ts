import type { NextFunction, Response } from "express";

import { User } from "@/models/User.model";

import type { TAuthRequest } from "@/middleware/auth";

export const getUser = async (
  req: TAuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId } = req;

    const users = await User.find({ _id: { $ne: userId } })
      .select("name email avatar")
      .limit(50);

    res.json(users);
  } catch (error) {
    res.status(500);
    next(error);
  }
};
