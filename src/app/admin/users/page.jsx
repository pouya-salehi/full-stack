import DashboardLayout from "@/app/dashboard/Layout";
import UsersList from "@/components/templates/UsersList";
import connectDB from "utils/connectedDB";
import User from "model/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

async function Page() {
  await connectDB();
  const session = await getServerSession(authOptions);

  if (!session) {
    return <div>لطفا ابتدا وارد حساب کاربری شوید</div>;
  }

  const admin = await User.findOne({ email: session.user.email });
  if (!admin || admin.role !== "ADMIN") {
    return <div>دسترسی غیر مجاز</div>;
  }

  const users = await User.find().select("-password");
  return (
    <DashboardLayout>
      <UsersList data={JSON.parse(JSON.stringify(users))} />
    </DashboardLayout>
  );
}

export default Page;
