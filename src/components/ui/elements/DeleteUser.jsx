"use client";
import { CiTrash } from "react-icons/ci";
import { BeatLoader } from "react-spinners";
function DeleteUser({ deleteHandler, loader }) {
  return (
    <button
      onClick={deleteHandler}
      className="flex items-center bg-red-600 px-2 py-1 rounded-sm text-white hover:bg-red-900 transition ease-in duration-300"
    >
      {loader ? <BeatLoader color="#ffffff" size={6} /> : "حذف کاربر"}
      <CiTrash size={20} />
    </button>
  );
}

export default DeleteUser;
