import connectDB from "utils/connectedDB";
import Profile from "model/Profile";
import AddProfilePage from "./AddProfilePage";
async function EditDashboardPage({ params }) {
  await connectDB();
  const { profileId } =await params;
  const profile = await Profile.findOne({ _id: profileId });
  if (!profile) return <h3>مشکلی پیش آمده لطفا دوباره امتحان کنید...</h3>;
  return <AddProfilePage data={JSON.parse(JSON.stringify(profile))} />;
}

export default EditDashboardPage;
