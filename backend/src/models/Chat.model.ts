import mongoose, { Schema, type HydratedDocument } from "mongoose";

type TChatData = {
  participants: mongoose.Types.ObjectId[];
  lastMessage?: mongoose.Types.ObjectId;
  lastMessageAt?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type TChat = HydratedDocument<TChatData>;

const ChatSchema = new Schema<TChatData>(
  {
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
      default: null,
    },
    lastMessageAt: {
      type: Date,
      default: Date.now(),
    },
  },
  { timestamps: true },
);

export const Chat = mongoose.model("Chat", ChatSchema);
