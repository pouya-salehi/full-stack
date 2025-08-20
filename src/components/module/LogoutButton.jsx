"use client";
import { FiLogOut } from "react-icons/fi";
import { signOut } from "next-auth/react";
function LogoutButton() {
  return (
    <button
      onClick={() =>
        signOut({
          redirect: true,
          callbackUrl: "/signin",
        })
      }
      className="bg-blue-900 text-white rounded-md flex items-center p-2 gap-2 hover:bg-blue-800 transition ease-in"
    >
      <FiLogOut />
      خروج از حساب کاربری
    </button>
  );
}

export default LogoutButton;
