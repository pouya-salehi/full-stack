import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
//
import connectDB from "utils/connectedDB";
import { authOptions } from "../api/auth/[...nextauth]/route";
//Models
import User from "model/User";
import Profile from "model/Profile";
//Templates
import AdimnPage from "@/components/templates/AdimnPage";
import DashboardLayout from "../dashboard/Layout";
async function admin() {
  await connectDB();
  const session = await getServerSession(authOptions);
  if (!session) redirect("/signin");
  const user = await User.findOne({ email: session.user.email });
  if (user.role !== "ADMIN") redirect("/dashboard");

  const profiles =await Profile.find({ published: false });
  return (
    <DashboardLayout role={user.role} email={user.email}>
      <AdimnPage profiles={profiles} />
    </DashboardLayout>
  );
}

export default admin;
