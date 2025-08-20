//Icons
import { SiHomebridge } from "react-icons/si";

import { HiOutlineLocationMarker } from "react-icons/hi";
import { RiHome3Line } from "react-icons/ri";
import { MdApartment } from "react-icons/md";
import { BiStore } from "react-icons/bi";
import { GiOfficeChair } from "react-icons/gi";
import { BiCalendarCheck } from "react-icons/bi";
//Components
import Title from "../ui/Title";
import ItemList from "../module/ItemList";
import { e2p, sp } from "utils/helper/replaceNumber";
import PhoneNumberTag from "../ui/elements/PhoneNumberTag";
import { Toaster } from "react-hot-toast";
import ShareButton from "../ui/elements/ShareButton";
function DetailsPage({ data }) {
  const {
    amenities,
    title,
    description,
    location,
    rules,
    realState,
    phone,
    price,
    category,
    constructionDate,
  } = data;
  const categories = {
    apartment: "آپارتمان",
    villa: "ویلا",
    store: "مغازه",
    office: "دفتر",
  };
  const icons = {
    villa: <RiHome3Line />,
    apartment: <MdApartment />,
    store: <BiStore />,
    office: <GiOfficeChair />,
  };
  return (
    <div className="w-full h-screen flex justify-center">
      <div className="flex flex-col w-full lg:w-4xl lg:flex-row">
        <div className="w-full">
          <header className="flex flex-col gap-2 border-b-1 border-gray-500">
            <h1 className="text-3xl font-thin">{title}</h1>
            <span className="flex items-center gap-2 text-gray-500">
              <HiOutlineLocationMarker />
              {location}
            </span>
          </header>
          <main className="border-b-1 border-gray-500">
            <div className="py-4">
              <Title>توضیحات</Title>
              <p className="mr-4">{description}</p>
            </div>
            <div className="py-4">
              <Title>امکانات</Title>
              <div className="mr-4">
                <ItemList data={amenities} />
              </div>
            </div>
            <div className="py-4">
              <Title>قوانین</Title>
              <div className="mr-4">
                <ItemList data={rules} />
              </div>
            </div>
          </main>
        </div>
        <div className="w-full lg:w-1/3 px-4 flex flex-col gap-4">
          <div className="shadow-lg shadow-black/10 flex items-center flex-col py-2 gap-1.5 text-gray-500 rounded-md">
            <div className="flex flex-col items-center gap-2">
              <SiHomebridge className="text-gray-500" size={80} />
              <p>املاک {realState}</p>
            </div>
            <PhoneNumberTag phone={phone} />
          </div>
          <div className="shadow-lg shadow-black/10 flex items-center flex-col py-2 gap-1.5 text-gray-500 rounded-md hover:bg-black/10 transition ease-in-out duration-500 hover:text-black">
            <ShareButton />
          </div>
          <div className="shadow-lg shadow-black/10 flex items-center flex-col py-4 gap-1.5 text-gray-500 rounded-md">
            <h3 className="flex items-center gap-2">
              {icons[category]}
              {categories[category]}
            </h3>
            <p>تومان{sp(price)}</p>
            <p className="flex items-center gap-2">
              <BiCalendarCheck />
              {new Date(constructionDate).toLocaleDateString("fa-IR")}
            </p>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
}

export default DetailsPage;
