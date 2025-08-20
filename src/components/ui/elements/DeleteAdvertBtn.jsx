"use client";
import { BeatLoader } from "react-spinners";
//Icons
import { RiDeleteBin3Line } from "react-icons/ri";
function DeleteAdvertBtn({ loader, deleteHandler }) {
  return (
    <button
      onClick={deleteHandler}
      className="py-2  px-4 border-1 flex items-center gap-2 border-black rounded-md hover:bg-blue-300 hover:text-white hover:border-blue-300 hover:shadow-lg hover:shadow-blue-300 transition ease-in ml-2"
    >
      {loader ? (
        <span className="px-4 flex justify-center">
          <BeatLoader color="#ffffff" size={8} />
        </span>
      ) : (
        <span className="flex items-center gap-2">
          حذف
          <RiDeleteBin3Line />
        </span>
      )}
    </button>
  );
}

export default DeleteAdvertBtn;
