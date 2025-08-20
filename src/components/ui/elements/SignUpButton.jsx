"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BeatLoader } from "react-spinners";
function SignUpButton({ loader, signupHandler }) {
  return (
    <button
      type="submit"
      onClick={signupHandler}
      className="bg-blue-700 text-white w-full py-2 rounded-md font-bold hover:bg-blue-600 focus:border-2 border-blue-300 transition ease-in"
      disabled={loader}
    >
      {loader ? <BeatLoader color="#ffffff" size={8} /> : "ثبت نام"}
    </button>
  );
}

export default SignUpButton;
