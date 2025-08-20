"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
// Functions to help
import { sp } from "utils/helper/replaceNumber";
// ui
import PublishBtn from "../ui/elements/PublishBtn";
import NoPermissionToPublisBtn from "../ui/elements/NoPermissionToPublisBtn";
// Toaster
import toast, { Toaster } from "react-hot-toast";
function AdminCard({ data }) {
  const [loader, setLoader] = useState(null);
  const { title, description, location, price, _id } = data;
  const router = useRouter();
  const deleteHandler = async () => {
    setLoader("delete");
    try {
      const res = await fetch(`/api/profile/publish/${_id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.status === "success") {
        toast.success("آگهی حذف شد");
        router.refresh();
      } else {
        toast.error(result.message || "آگهی حذف نشد");
      }
    } catch (error) {
      toast.error("مشکلی پیش آمد");
    } finally {
      setLoader(null);
    }
  };
  const publishHandler = async () => {
    setLoader("publish");
    try {
      const res = await fetch(`/api/profile/publish/${_id}`, {
        method: "PATCH",
      });
      const result = await res.json();
      if (result.status === "success") {
        toast.success(result.message || "آگهی منتشر شد");
        router.refresh();
      } else {
        toast.error(result.message || "مشکلی پیش آمد");
      }
    } catch (error) {
      toast.error("آگهی حذف نشد");
    } finally {
      setLoader(null);
    }
  };
  return (
    <div className="shadow-md shadow-black/20 flex flex-col gap-3 p-2">
      <h3>{title}</h3>
      <p className="w-full truncate">{description}</p>
      <div className="flex justify-between gap-2">
        <span>{location}</span>
        <span>تومان{sp(price)}</span>
      </div>
      <div className="flex gap-2">
        <PublishBtn
          publishHandler={publishHandler}
          loader={loader === "publish"}
        />
        <NoPermissionToPublisBtn
          deleteHandler={deleteHandler}
          loader={loader === "delete"}
        />
      </div>
      <Toaster />
    </div>
  );
}

export default AdminCard;
