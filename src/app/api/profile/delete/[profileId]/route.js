import connectDB from "utils/connectedDB";
import User from "model/User";
import Profile from "model/Profile";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function DELETE(req, context) {
  const id = context.params.profileId;
  try {
    await connectDB();
  } catch {
    return NextResponse.json(
      { status: "failed", message: "مشکلی در سرور رخ داده است" },
      { status: 500 }
    );
  }
  const session = await getServerSession(req);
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
      { status: 404 }
    );
  }
  const profile = await Profile.findOne({ _id: id });
  if (!user._id.equals(profile.userId)) {
    return NextResponse.json(
      { status: "failed", message: "دسترسی شما به این آگهی محدود شده است" },
      { status: 403 }
    );
  }
  await Profile.deleteOne({ _id: id });
  return NextResponse.json(
    { status: "success", message: "آگهی کورد نظر حذف شده" },
    { status: 200 }
  );
}
