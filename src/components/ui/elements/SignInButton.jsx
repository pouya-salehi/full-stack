"use client";
import { BeatLoader } from "react-spinners";
function SignInButton({ loader, signinHandler }) {
  return (
    <button
      type="submit"
      onClick={signinHandler}
      className="bg-blue-700 text-white w-full py-2 rounded-md font-bold hover:bg-blue-600 focus:border-2 border-blue-300 transition ease-in"
      disabled={loader}
    >
      {loader ? <BeatLoader color="#ffffff" size={8} /> : "ورود"}
    </button>
  );
}

export default SignInButton;
