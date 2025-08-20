"use client";
import { e2p } from "utils/helper/replaceNumber";
import { BsPhoneVibrate } from "react-icons/bs";
import toast from "react-hot-toast";
function PhoneNumberTag({phone}) {
  const copyHandler = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("شماره کپی شد");
    } catch (err) {
      toast.error("دوباره امتحان کنید");
    }
  };
  return (
    <div
      className="flex items-center gap-2 cursor-pointer"
      onClick={copyHandler}
      title="کلیک کنید"
    >
      <BsPhoneVibrate className="" size={20} />
      <p>{e2p(phone)}</p>
    </div>
  );
}

export default PhoneNumberTag;
