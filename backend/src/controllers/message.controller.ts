import type { NextFunction, Response } from "express";

import { Chat } from "@/models/Chat.model";
import { Message } from "@/models/Message.model";

import type { TAuthRequest } from "@/middleware/auth";

export const getMessage = async (
  req: TAuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      userId,
      params: { chatId },
    } = req;

    const chat = await Chat.findOne({
      _id: chatId,
      participants: userId,
    });

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const messages = await Message.find({
      chat: chatId,
    })
      .populate("sender", "name email avatar")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500);
    next(error);
  }
};
