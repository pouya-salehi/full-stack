import connectDB from "utils/connectedDB";
import User from "model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json(
      { status: "failed", message: "مشکلی در سرور رخ داده" },
      { status: 500 }
    );
  }
  if (!params || !params.userId) {
    return NextResponse.json(
      { status: "failed", message: "شناسه کاربر ارسال نشده" },
      { status: 400 }
    );
  }
  const { userId } = params;

  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { status: "failed", message: "لطفا وارد حساب کاربری خود شوید" },
      { status: 401 }
    );
  }

  const admin = await User.findOne({ email: session.user.email });
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json(
      { status: "failed", message: "دسترسی غیر مجاز" },
      { status: 403 }
    );
  }

  const deleted = await User.deleteOne({ _id: userId });

  if (deleted.deletedCount === 0) {
    return NextResponse.json(
      { status: "failed", message: "کاربر یافت نشد" },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { status: "success", message: "کاربر حذف شد" },
    { status: 200 }
  );
}
