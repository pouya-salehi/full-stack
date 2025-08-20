"use client";
import { BeatLoader } from "react-spinners";
function NoPermissionToPublisBtn({ deleteHandler, loader }) {
  return (
    <button
      className="bg-red-700 text-white py-1 px-2 rounded-sm"
      onClick={deleteHandler}
      disabled={loader}
    >
      {loader ? <BeatLoader color="#ffffff" size={6} /> : "حذف آگهی "}
    </button>
  );
}

export default NoPermissionToPublisBtn;
