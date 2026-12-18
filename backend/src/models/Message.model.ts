import mongoose, { Schema, type HydratedDocument } from "mongoose";

type TMessageData = {
  chat: mongoose.Types.ObjectId;
  sender: mongoose.Types.ObjectId;
  text: string;
  createdAt: Date;
  updatedAt: Date;
};

export type TMessage = HydratedDocument<TMessageData>;

const MessageSchema = new Schema<TMessageData>(
  {
    chat: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Chat",
    },
    sender: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

MessageSchema.index({
  chat: 1,
  createdAt: 1,
});

export const Message = mongoose.model("Message", MessageSchema);
