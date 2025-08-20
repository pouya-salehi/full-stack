import DashboardCard from "../module/DashboardCard";
function MyProfilePage({ profiles }) {
  return (
    <div className="px-4">
      {profiles.length ? null : (
        <div className="flex items-center w-full h-90">
          <p className="bg-blue-300 w-full text-center rounded-md text-white text-2xl py-2">
            هیج آگهی ثبت نشده است
          </p>
        </div>
      )}
      <div className="flex flex-col gap-4">
        {profiles.map((item) => (
          <DashboardCard
            key={item._id}
            data={JSON.parse(JSON.stringify(item))}
          />
        ))}
      </div>
    </div>
  );
}

export default MyProfilePage;
