"use client";
import { BeatLoader } from "react-spinners";
function PublishBtn({ publishHandler, loader }) {
  return (
    <button
      className="bg-green-700 text-white py-1 px-2 rounded-sm"
      onClick={publishHandler}
      disabled={loader}
    >
      {loader ? <BeatLoader color="#ffffff" size={6} /> : "انتشار"}
    </button>
  );
}

export default PublishBtn;
