"use client";
import { BeatLoader } from "react-spinners";
function SubmitAdvert({ editHandler, submitHandler, loader, data }) {
  return (
    <button
      onClick={data ? editHandler : submitHandler}
      disabled={loader}
      className="bg-blue-300 w-full py-2 text-xl text-white rounded-md hover:bg-blue-500 transition ease-in active:bg-blue-500 border-2 border-blue-200"
    >
      {loader ? (
        <BeatLoader color="#ffffff" size={8} />
      ) : data ? (
        "ویرایش آگهی"
      ) : (
        "ثبت آگهی"
      )}
    </button>
  );
}

export default SubmitAdvert;
