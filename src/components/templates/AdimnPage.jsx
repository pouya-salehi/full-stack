import AdminCard from "../module/AdminCard";

function AdimnPage({ profiles }) {
  return (
    <div className="px-2">
      {profiles.length ? null : (
        <div className="h-22 items-center justify-center flex px-10">
          <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
            هیچ آگهی در انتظار تایید وجود ندارد
          </h1>
        </div>
      )}
      {profiles.map((item) => (
        <AdminCard key={item._id} data={JSON.parse(JSON.stringify(item))} />
      ))}
    </div>
  );
}

export default AdimnPage;
