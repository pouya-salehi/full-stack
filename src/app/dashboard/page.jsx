import DashboardPage from "@/components/templates/DashboardPage";
import DashboardLayout from "./Layout";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import connectDB from "utils/connectedDB";
import User from "model/User";
import { redirect } from "next/navigation";
async function page() {
  await connectDB();
  const session = await getServerSession(authOptions);
  const user = await User.findOne({ email: session.user.email });
  if (!session) redirect("/signin");
  return (
    <DashboardLayout>
      <DashboardPage createdAt={user.createdAt} />
    </DashboardLayout>
  );
}

export default page;
