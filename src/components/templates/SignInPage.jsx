"use client";
import { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import SignInButton from "../ui/elements/SignInButton";
import { signIn } from "next-auth/react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";

function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPasswrod] = useState("");
  const [loader, setLoader] = useState(null);
  const [showPassword, setShowpassword] = useState(false);
  const showPasswordHandler = () => {
    setShowpassword((prevPass) => !prevPass);
  };
  const router = useRouter();
  const signinHandler = async (e) => {
    e.preventDefault();

    try {
      setLoader(true);
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      setLoader(false);
      if (res.error) {
        toast.error("اروری رخ داده است");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error("خطایی در ثبت‌نام رخ داد");
    }
  };

  return (
    <div className="sm:main md:flex justify-center items-center mt-40 ">
      <div className="text-center bg-slate-50 py-10 px-8 rounded-lg shadow-lg shadow-black/10">
        <h2 className="text-blue-800 font-bold">فرم ورود</h2>
        <div className="flex justify-start items-start flex-col mt-4">
          <label htmlFor="email">ایمیل:</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-slate-800 rounded-md py-1 px-4 md:w-sm xl:sm"
          />
        </div>
        <div className="flex justify-start items-start flex-col mt-4">
          <label htmlFor="password">رمز عبور:</label>
          <div className="w-full border-2 border-slate-800 rounded-md flex items-center pl-2 justify-between md:w-sm xl:sm">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPasswrod(e.target.value)}
              className="border-0 outline-none py-1 px-4 md:w-sm xl:sm"
            />
            <button type="button" onClick={showPasswordHandler}>
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
        </div>
        <div className="py-8">
          <SignInButton
            loader={loader}
            setLoader={setLoader}
            signinHandler={signinHandler}
          />
        </div>
        <div>
          <h3>حساب کاربری بسازید؟</h3>
          <Link href="/signup" className="underline">
            ثبت‌ نام
          </Link>
        </div>
      </div>
      <Toaster />
    </div>
  );
}

export default SignInPage;
