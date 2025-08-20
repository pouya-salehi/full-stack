import connectDB from "utils/connectedDB";
import Profile from "model/Profile";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import User from "model/User";
import mongoose from "mongoose";
export async function PATCH(req, context) {
  const id = context.params.profileId;

  try {
    await connectDB();
  } catch (error) {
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
  if (user.role !== "ADMIN") {
    return NextResponse.json(
      { status: "failed", message: "دسترسی محدود" },
      { status: 403 }
    );
  }
  const profile = await Profile.findOne({ _id: id });
  profile.published = true;
  await profile.save();

  return NextResponse.json(
    { status: "success", message: "آگهی منتشر شد" },
    { status: 200 }
  );
}

export async function DELETE(req, context) {
  const id = context.params.profileId;

  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json(
      { status: "failed", message: "مشکلی در سرور به وجود آمده" },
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
  let ObjectId;
  try {
    ObjectId = new mongoose.Types.ObjectId(id);
  } catch (error) {
    return NextResponse.json(
      { status: "failed", message: "شناسه نامعتبر است" },
      { status: 400 }
    );
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json(
      { status: "failed", message: "دسترسی محدود" },
      { status: 404 }
    );
  }
  const profile = await Profile.findOne({_id: ObjectId});
  if (!profile) {
    return NextResponse.json(
      { status: "failed", message: "آگهی یافت نشد" },
      { status: 404 }
    );
  }

  await Profile.findByIdAndDelete(id);

  return NextResponse.json(
    { status: "success", message: "آگهی حذف شد" },
    { status: 200 }
  );
}
