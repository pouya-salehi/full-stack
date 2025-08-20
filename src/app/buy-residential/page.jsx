import BuyResidentialPage from "@/components/templates/BuyResidentialPage";

async function BuyResidential({ searchParams = {} }) {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/profile`, {
    cache: "no-store",
  });
  const data = await res.json();
  if (data.error)
    return (
      <div className="h-22 items-center justify-center flex px-10">
        <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
          مشکلی در سرور پیش آمده
        </h1>
      </div>
    );
  let finalData = Array.isArray(data.data) ? data.data : data;
  if (searchParams.category) {
    finalData = finalData.filter((i) => i.category === searchParams.category);
  }
  return <BuyResidentialPage data={finalData} />;
}

export default BuyResidential;
