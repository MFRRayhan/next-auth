"use server";

import { connect } from "@/app/lib/dbConnect";
import bcrypt from "bcryptjs";

export const postUser = async (payload) => {
  // console.log(payload);

  try {
    const usersCollection = connect("users");
    const hashPassword = await bcrypt.hash(payload.password, 10);

    const userExists = await usersCollection.findOne({ email: payload.email });

    if (userExists) {
      return {
        success: false,
        message: "user already exists",
      };
    }

    const newUser = {
      ...payload,
      password: hashPassword,
      role: "user",
      createdAt: new Date().toISOString(),
    };
    const result = await usersCollection.insertOne(newUser);

    if (result.acknowledged) {
      return {
        success: true,
        message: `user inserted by userID ${result.insertedId.toString()}`,
      };
    }
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "something went wrong",
    };
  }
};
