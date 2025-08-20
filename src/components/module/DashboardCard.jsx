"use client";
import Card from "./Card";
//Icons
import { CiEdit } from "react-icons/ci";
//Navigation
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
//ui
import DeleteAdvertBtn from "../ui/elements/DeleteAdvertBtn";
function DashboardCard({ data }) {
  const [loader, setLoader] = useState(null);
  const router = useRouter();
  const editHandler = () => {
    router.push(`/dashboard/my-profile/${data._id}`);
  };
  const deleteHandler = async () => {
    setLoader(true);
    try {
      const res = await fetch(`/api/profile/delete/${data._id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.status === "failed") {
        toast.error(result.message);
      } else {
        toast.success(result.message);
        router.refresh();
      }
    } catch (error) {
      toast.error("مشکلی پیش آمده");
    } finally {
      setLoader(false);
    }
  };
  return (
    <div className="w-full grid grid-cols-2 shadow-md shadow-black/10 p-4 rounded-md">
      <div className="w-4/6 h-full">
        <Card data={data} />
      </div>
      <div className="w-full flex justify-end h-full items-end content-end">
        <DeleteAdvertBtn loader={loader} deleteHandler={deleteHandler} />
        <button
          onClick={editHandler}
          className="py-2  px-4 flex items-center gap-2 border-1 border-black rounded-md hover:bg-blue-300 hover:text-white hover:border-blue-300 hover:shadow-lg hover:shadow-blue-300 transition ease-in"
        >
          ویرایش
          <CiEdit />
        </button>
      </div>
      <Toaster />
    </div>
  );
}

export default DashboardCard;
