import connectDB from "utils/connectedDB";
import Profile from "model/Profile";
import DetailsPage from "@/components/templates/DetailsPage";
async function ProfileDetails({ params }) {
  const { profileId } =await params;
  await connectDB();
  const profile = await Profile.findOne({ _id: profileId });
  if (!profile)
    return (
      <div className="h-22 items-center justify-center flex px-10">
        <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
          مشکلی پیش آمده است
        </h1>
      </div>
    );
  return <DetailsPage data={profile} />;
}

export default ProfileDetails;
