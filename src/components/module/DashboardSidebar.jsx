import { CgProfile } from "react-icons/cg";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import connectDB from "utils/connectedDB";
import Profile from "model/Profile";
async function DashboardSidebar({ email, role }) {
  await connectDB();
  const session = await getServerSession(authOptions);
  let pendingAds = 0;
  if (role === "ADMIN") {
    pendingAds = await Profile.countDocuments({ published: false });
  }
  return (
    <div>
      <div className="flex flex-col justify-center text-center items-center border-b-1 border-b-slate-500">
        <CgProfile className="text-slate-700" size={40} />
        {role === "ADMIN" ? <p>ادمین</p> : null}
        <p>{session?.user.email}</p>
      </div>
      <div className="flex flex-col gap-2 py-8">
        <Link
          className="hover:text-slate-700 transition ease-in"
          href="/dashboard"
        >
          حساب کاربری
        </Link>
        <Link
          className="hover:text-slate-700 transition ease-in"
          href="/dashboard/my-profile"
        >
          آگهی های من
        </Link>
        <Link
          className="hover:text-slate-700 transition ease-in"
          href="/dashboard/add"
        >
          ثبت آگهی
        </Link>
        {role === "ADMIN" ? (
          <Link
            href="/admin"
            className="hover:text-slate-700 transition ease-in"
          >
            در انتظار تایید
            {pendingAds > 0 && (
              <span className="bg-red-500 mr-2 text-white rounded-full px-2 text-center text-sm">
                {pendingAds}
              </span>
            )}
          </Link>
        ) : null}
        {role === "ADMIN" ? (
          <Link
            className="hover:text-slate-700 transition ease-in"
            href="/admin/users"
          >
            لیست کاربران{" "}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export default DashboardSidebar;
