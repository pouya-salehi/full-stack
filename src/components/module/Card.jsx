import { RiHome3Line } from "react-icons/ri";
import { MdApartment } from "react-icons/md";
import { BiStore } from "react-icons/bi";
import { GiOfficeChair } from "react-icons/gi";
import { IoPricetagsOutline } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { BsTextareaT } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";
import Link from "next/link";
//functions
import { sp } from "utils/helper/replaceNumber";
function Card({ data: { _id, category, title, location, price } }) {
  const icons = {
    villa: <RiHome3Line className="text-white p-0" />,
    apartment: <MdApartment className="text-white p-0" />,
    store: <BiStore className="text-white p-0" />,
    office: <GiOfficeChair className="text-white p-0" />,
  };
  return (
    <div className="flex flex-col gap-2 justify-center border-l-1 border-l-black/10">
      <div className="bg-blue-300 w-fit p-1 rounded-sm">{icons[category]}</div>
      <div className="text-gray-600 flex gap-2 flex-col">
        <h3 className="flex gap-2">
          <BsTextareaT className="text-gray-300" />
          {title}
        </h3>
        <h3 className="flex gap-2">
          <HiOutlineLocationMarker className="text-gray-300" />
          {location}
        </h3>
        <span className="flex gap-2">
          <IoPricetagsOutline className="text-gray-300" />
          {sp(price)} تومان
        </span>
      </div>
      <div className="w-full py-4">
        <Link href={`/buy-residential/${_id}`}>
          <button className="w-full flex items-center justify-center text-gray-600 transition-all duration-500 ease-in-out group">
            <span className="transition-all duration-500 ease-in-out group-hover:scale-105">
              {" "}
              مشاهده آگهی
            </span>
            <IoIosArrowBack className="transition-all duration-500 ease-in-out group-hover:-translate-x-2 group-hover:opacity-0" />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Card;
