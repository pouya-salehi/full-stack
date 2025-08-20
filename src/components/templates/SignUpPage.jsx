"use client";
import { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import SignUpButton from "../ui/elements/SignUpButton";
function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPasswrod] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [loader, setLoader] = useState(null);
  const router = useRouter();
  const signupHandler = async (e) => {
    e.preventDefault();

    if (password !== rePassword) {
      toast.error("عدم تطابق رمز عبور");
      return;
    }

    try {
      setLoader(true);
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();

      if (res.status === 201) {
        router.push("/signin");
        toast.success("ثبت نام شما با موفقیت انجام شد");
      } else {
        toast.error(data.message || "مشکلی در ثبت‌نام وجود دارد");
      }
    } catch (err) {
      toast.error("خطایی در ثبت‌نام رخ داد");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="sm:main md:flex justify-center items-center mt-40 ">
      <div className="text-center bg-slate-50 py-10 px-8 rounded-lg shadow-lg shadow-black/10">
        <h2 className="text-blue-800 font-bold">فرم ثبت نام</h2>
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
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPasswrod(e.target.value)}
            className="w-full border-2 border-slate-800 rounded-md py-1 px-4 md:w-sm xl:sm"
          />
        </div>
        <div className="flex justify-start items-start flex-col mt-4">
          <label htmlFor="password">تکرار رمز عبور:</label>
          <input
            type="password"
            id="password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
            className="w-full border-2 border-slate-800 rounded-md py-1 px-4 md:w-sm xl:sm"
          />
        </div>
        <div className="py-8">
          <SignUpButton
            loader={loader}
            setLoader={setLoader}
            signupHandler={signupHandler}
          />
        </div>
        <div>
          <h3>حساب کاربری دارید؟</h3>
          <Link href="/signin" className="underline">
            ورود
          </Link>
        </div>
      </div>
      <Toaster />
    </div>
  );
}

export default SignUpPage;
