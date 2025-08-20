"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { SlLogin } from "react-icons/sl";
import LogoutButton from "@/components/module/LogoutButton";
function Navbar() {
  const { data } = useSession();
  return (
    <div className="w-full flex items-center justify-center py-4">
      <nav className="flex w-md justify-around items-center">
        <div className="flex gap-4">
          <ul>
            <li>
              <Link href="/">خانه</Link>
            </li>
          </ul>
          <li>
            <Link href="/buy-residential">آگهی ها</Link>
          </li>
        </div>
        <div>
          {data ? (
            <LogoutButton />
          ) : (
            <Link
              href="/signin"
              className="bg-blue-900 text-white rounded-md flex items-center p-2 gap-2 hover:bg-blue-800 transition ease-in"
            >
              <SlLogin />
              <span>ورود به حساب کاربری</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
