import type { NextFunction, Response } from "express";
import { Types } from "mongoose";

import { Chat } from "@/models/Chat.model";

import type { TAuthRequest } from "@/middleware/auth";

export const getChats = async (
  req: TAuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { userId } = req;

    const chats = await Chat.find({ participants: userId })
      .populate("participants", "name email avatar")
      .populate("lastMessage")
      .sort({ lastMessageAt: -1 });

    const formatedChats = chats.map((chat) => {
      const otherParticapant = chat.participants.find(
        (participant) => participant._id.toString() !== userId,
      );

      return {
        _id: chat._id,
        participant: otherParticapant,
        lastMessage: chat.lastMessage,
        createdAt: chat.createdAt,
      };
    });

    res.json(formatedChats);
  } catch (error) {
    res.status(500);
    next(error);
  }
};
export const getOrCreateChat = async (
  req: TAuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      userId,
      params: { participantId },
    } = req;

    if (!participantId) {
      return res.status(400).json({ error: "participantId required" });
    }

    if (Types.ObjectId.isValid(participantId as string)) {
      return res.status(400).json({ message: "Invalid participantId" });
    }

    if (participantId === userId) {
      return res
        .status(400)
        .json({ error: "participantId must not same userId" });
    }

    let chat = await Chat.findOne({
      participants: { $all: [userId, participantId] },
    })
      .populate("participants", "name email avatar")
      .populate("lastMessage");

    if (!chat) {
      const newChat = new Chat({
        participants: [userId, participantId],
        lastMessageAt: new Date(),
      });

      await newChat.save();

      chat = await newChat.populate("participants", "name email avatar");
    }

    const otherParticapant = chat.participants.find(
      (p) => p._id.toString() !== userId,
    );

    res.json({
      _id: chat._id,
      participant: otherParticapant ?? null,
      lastMessage: chat.lastMessage,
      lastMessageAt: chat.lastMessageAt,
      createdAt: chat.createdAt,
    });
  } catch (error) {
    res.status(500);
    next(error);
  }
};
