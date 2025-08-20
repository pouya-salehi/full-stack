"use client";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import DeleteUser from "../ui/elements/DeleteUser";
function UsersList({ data }) {
  const router = useRouter();
  const [loader, setLoader] = useState(null);
  const deleteHandler = async (id) => {
    setLoader(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.status === "success") {
        toast.success("کاربر حذف شد");
        router.refresh();
      } else {
        toast.error("مشکلی پیش آمده");
      }
    } catch (error) {
      toast.error("مشکلی در سرور به وجود آمده");
    } finally {
      setLoader(null);
    }
  };
  return (
    <div className="">
      <div className="h-22 items-center justify-center flex px-10">
        <h1 className="bg-blue-300 w-full text-center text-white text-2xl rounded-md py-2">
          لیست کاربران فعال
        </h1>
      </div>
      <div className="px-10">
        <table className="w-full">
          <thead className="rounded-md">
            <tr className="bg-gray-300 h-10">
              <th>ایمیل</th>
              <th>نقش</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {data
              .filter((user) => user.role !== "ADMIN")
              .map((user) => (
                <tr key={user._id} className="odd:bg-gray-200 even:bg-gray-50">
                  <td className="text-center">{user.email}</td>
                  <td className="text-center">{user.role}</td>
                  <td className="text-center flex justify-center">
                    <DeleteUser
                      deleteHandler={() => deleteHandler(user._id)}
                      loader={loader === user._id}
                    />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <Toaster />
    </div>
  );
}

export default UsersList;
