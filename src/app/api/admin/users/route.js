import connectDB from "utils/connectedDB";
import User from "model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json(
      {
        status: "failed",
        message: "مشکلی در سرور رخ داده",
      },
      { status: 500 }
    );
  }
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { status: "failed", message: "لطفا وارد حساب کاربری خود شوید" },
      { status: 401 }
    );
  }
  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return NextResponse.json(
      { status: "failed", message: "حساب کاربری یافت نشد" },
      { status: 403 }
    );
  }
  const users = await User.find().select("-password");
  return NextResponse.json({users}, { status: 200 });
}
