import DashboardLayout from "../Layout";
import MyProfilePage from "@/components/templates/MyProfilePage";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "utils/connectedDB";
import User from "model/User";
async function page() {
  await connectDB();
  const session = await getServerSession(authOptions);
  const [user] = await User.aggregate([
    { $match: { email: session.user.email } },
    {
      $lookup: {
        from: "profiles",
        foreignField: "userId",
        localField: "_id",
        as: "profiles",
      },
    },
  ]);
  return (
    <DashboardLayout>
      <MyProfilePage profiles={user.profiles} />
    </DashboardLayout>
  );
}

export default page;
