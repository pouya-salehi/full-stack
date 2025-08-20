import { FaCheckDouble } from "react-icons/fa";
import { LiaCitySolid } from "react-icons/lia";
import CategoryCard from "../module/CategoryCard";

function HomePage() {
  const services = ["خرید", "رهن", "فروش", "اجاره"];
  const cities = ["تهران", "سنندج", "اصفهان", "شیراز", "مشهد", "کرج"];
  return (
    <div className="w-full h-full">
      <div className="h-22 items-center justify-center flex px-10">
        <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
          سامانه خرید و اجاره ملک
        </h1>
      </div>
      <main className="flex justify-center h-20">
        <ul className="flex gap-4">
          {services.map((i) => (
            <li key={i} className="flex items-center text-slate-500">
              <FaCheckDouble className="ml-1" size={10} />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </main>
      <div className="flex flex-col items-center gap-2 xl:grid grid-cols-4 px-30">
        <CategoryCard title="خانه ویلایی" name="villa" />
        <CategoryCard title="آپارتمان" name="apartment" />
        <CategoryCard title="مغازه" name="store" />
        <CategoryCard title="دفتر" name="office" />
      </div>
      <div className="py-10">
        <div className="h-22 items-center justify-center flex px-10">
          <h3 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
            شهرهای پر بازدید
          </h3>
        </div>
        <ul className="grid grid-cols-3 w-full justify-items-center gap-2 py-6">
          {cities.map((i) => (
            <li
              key={i}
              className="border-4 rounded-md border-slate-500/10 flex justify-center items-center w-22 h-22"
            >
              <span className="flex flex-col items-center gap-2">
                <LiaCitySolid />
                {i}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HomePage;
