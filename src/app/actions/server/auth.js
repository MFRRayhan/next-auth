"use server";

import { connect } from "@/app/lib/dbConnect";
import bcrypt from "bcryptjs";

export const postUser = async (payload) => {
  console.log(payload);

  try {
    const hashPassword = await bcrypt.hash(payload.password, 10);
    const usersCollection = connect("users");

    // - check user exist or not
    const isExist = await usersCollection.findOne({ email: payload.email });

    if (isExist) {
      return {
        success: false,
        message: "User already exists",
      };
    }

    // - create a new user
    const newUser = {
      ...payload,
      createdAt: new Date().toISOString(),
      role: "user",
      password: hashPassword,
    };

    // - send user to database
    const result = await usersCollection.insertOne(newUser);

    if (result.acknowledged) {
      return {
        success: true,
        message: `user created with ${result.insertedId.toString()}`,
      };
    }
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "something is wrong",
    };
  }
};
