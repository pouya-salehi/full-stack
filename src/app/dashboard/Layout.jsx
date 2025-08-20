import DashboardSidebar from "@/components/module/DashboardSidebar";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import connectDB from "utils/connectedDB";
import User from "model/User";
async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signin");

  await connectDB();
  const user = await User.findOne({ email: session.user.email });

  if (!user)
    return (
      <div className="h-22 items-center justify-center flex px-10">
        <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
          مشکلی پیش آمده است
        </h1>
      </div>
    );
  return (
    <div className="flex gap-4 flex-col md:flex-row lg:flex-row">
      <div className="w-full h-fit shadow-md shadow-black/30 rounded-md flex flex-col items-center justify-center lg:w-1/5">
        <aside>
          <DashboardSidebar role={user.role} email={user.email} />
        </aside>
      </div>
      <div className="lg:w-4/5 min-h-screen">{children}</div>
    </div>
  );
}

export default DashboardLayout;
