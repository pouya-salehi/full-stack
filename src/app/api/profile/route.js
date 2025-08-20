import connectDB from "utils/connectedDB";
import Profile from "model/Profile";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import User from "model/User";
import { Types } from "mongoose";
export async function GET() {
  try {
    await connectDB();
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { status: "failed", message: "مشکلی در سرور رخ داده است" },
      { status: 500 }
    );
  }
  const profiles = await Profile.find({ published: true }).select("-userId");
  return NextResponse.json(
    { status: "success", data: profiles },
    { status: 200 }
  );
}

export async function POST(req) {
  const body = await req.json();
  const {
    title,
    description,
    location,
    phone,
    price,
    realState,
    constructionDate,
    category,
    rules,
    amenities,
  } = body;

  try {
    await connectDB;
  } catch (err) {
    return NextResponse.json(
      { status: "failed", message: "مشکلی در سرور رخ داده است" },
      { status: 500 }
    );
  }
  const session = await getServerSession(req);
  if (!session) {
    return NextResponse.json(
      { status: "failed", message: "لطفا وارد حساب کاربری خود بشید" },
      { status: 401 }
    );
  }
  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return NextResponse.json(
      { status: "failed", message: "حساب کاربری شما یافت نشد" },
      { status: 500 }
    );
  }
  if (
    !title ||
    !description ||
    !location ||
    !phone ||
    !price ||
    !realState ||
    !constructionDate ||
    !category
  ) {
    return NextResponse.json(
      { status: "failed", message: "اطلاعات شما به طور کامل وارد نشده" },
      { status: 400 }
    );
  }
  const newProfile = await Profile.create({
    title,
    description,
    location,
    phone,
    price: +price,
    realState,
    constructionDate,
    category,
    userId: new Types.ObjectId(user._id),
  });
  console.log(newProfile);
  return NextResponse.json(
    { status: "success", message: "آگهی جدید اضافه شد" },
    { status: 201 }
  );
}

export async function PATCH(req) {
  const body = await req.json();
  const {
    _id,
    title,
    description,
    location,
    phone,
    price,
    realState,
    constructionDate,
    category,
    rules,
    amenities,
  } = body;
  try {
    await connectDB();
  } catch (error) {
    return NextResponse.json(
      { status: "failed", message: "خطا در اتصال در دیتا بیس" },
      { status: 500 }
    );
  }
  const session = await getServerSession(req);
  if (!session) {
    return NextResponse.json(
      { status: "failed", message: "لطفا وارد حساب کاربری هود شوید" },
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
  if (
    !_id ||
    !title ||
    !description ||
    !location ||
    !phone ||
    !price ||
    !realState ||
    !constructionDate ||
    !category
  ) {
    return NextResponse.json(
      { status: "failed", message: "اطلاعات شما به طور کامل وارد نشده" },
      { status: 400 }
    );
  }

  const profile = await Profile.findOne({ _id });
  if (!user._id.equals(profile.userId)) {
    return NextResponse.json(
      { status: "failed", message: "دسترسی شما به این آگهی محدود شده است" },
      { status: 403 }
    );
  }
  profile.title = title;
  profile.description = description;
  profile.location = location;
  profile.phone = phone;
  profile.realState = realState;
  profile.price = price;
  profile.constructionDate = constructionDate;
  profile.amenities = amenities;
  profile.rules = rules;
  profile.category = category;
  profile.save();
  return NextResponse.json(
    { status: "success", message: "آگهی با موفقیت ویرایش شد." },
    { status: 200 }
  );
}
