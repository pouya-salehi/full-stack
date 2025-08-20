"use client";
import { useClipboard } from "use-clipboard-copy";
import toast from "react-hot-toast";
import { LuShare2 } from "react-icons/lu";

function ShareButton() {
  const clipBoard = useClipboard();

  const copyHandler = () => {
    clipBoard.copy(window.location.href);
    toast.success("لینک کپی شد");
  };
  return (
    <button className="flex items-center w-full justify-center py-2" onClick={copyHandler}>
      اشتراک گذاری
      <LuShare2 />
    </button>
  );
}

export default ShareButton;
