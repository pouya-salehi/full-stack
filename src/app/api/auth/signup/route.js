import { NextResponse } from "next/server";
import connectDB from "utils/connectedDB";
import User from "model/User";
import { hashPassword } from "utils/auth";

export async function POST(req) {
  const { email, password } = await req.json();
  console.log({ email, password });
  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json(
      { status: "failed", message: "Error in connecting to Data base" },
      { status: 500 }
    );
  }
  if (!email || !password) {
    return NextResponse.json(
      { status: "failed", message: "Please enter valid information" },
      { status: 422 }
    );
  }
  const exsitingUser = await User.findOne({ email });
  if (exsitingUser) {
    return NextResponse.json(
      { status: "failed", message: "You have already have an account" },
      { status: 422 }
    );
  }
  const hashedPassword = await hashPassword(password);
  const newUser = await User.create({ email: email, password: hashedPassword });
  console.log({ newUser });
  return NextResponse.json(
    { status: "success", message: "Your account has been creatd successfully" },
    { status: 201 }
  );
}
