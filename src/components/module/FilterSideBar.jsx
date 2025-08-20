import { HiFilter } from "react-icons/hi";
import Link from "next/link";
function FilterSideBar() {
  const queries = [
    { villa: "ویلا" },
    { apartment: "آپارتمان" },
    { store: "مغازه" },
    { office: "دفتر" },
  ];
  return (
    <div className="">
      <h3 className="flex items-center gap-1.5 text-xl">
        <HiFilter className="text-gray-500" />
        <span className="text-gray-400"> دسته بندی</span>
      </h3>
      <div className="text-gray-500 flex flex-row lg:flex-col mr-5 gap-1 py-2">
        <Link href="/buy-residential">همه</Link>
        {queries.map((query, index) => (
          <Link
            key={index}
            href={{
              pathname: "/buy-residential",
              query: { category: Object.keys(query) },
            }}
          >
            {Object.values(query)}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default FilterSideBar;
