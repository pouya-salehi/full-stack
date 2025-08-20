import Card from "../module/Card";
import FilterSideBar from "../module/FilterSideBar";
function BuyResidentialPage({ data }) {
  return (
    <div className="w-full flex flex-col xl:flex-row py-20">
      <aside className="w-full xl:w-1/5 flex justify-center">
        <FilterSideBar />
      </aside>
      <main className="w-full flex flex-col xl:grid grid-cols-3 gap-10">
        {data.length ? null : (
          <div className="h-22 items-center justify-center flex px-10">
            <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
              هیچ آگهی ثبت نشده است
            </h1>
          </div>
        )}
        {data.map((profile) => (
          <Card key={profile._id} data={profile} />
        ))}
      </main>
    </div>
  );
}

export default BuyResidentialPage;
