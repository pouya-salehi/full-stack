"use client";
import { useEffect, useState } from "react";
import TextInput from "../module/TextInput";
import RadioListBtns from "../module/RadioListBtns";
import TextList from "../module/TextList";
import CustomDatePicker from "../module/CustomDatePicker";
import toast, { Toaster } from "react-hot-toast";
import SubmitAdvert from "../ui/elements/SubmitAdvert";
import { useRouter } from "next/navigation";
function AddProfilePage({ data }) {
  const [loader, setLoader] = useState(null);
  const [profileData, setProfileData] = useState({
    title: "",
    description: "",
    location: "",
    phone: "",
    price: "",
    realState: "",
    constructionDate: new Date(),
    category: "",
    rules: [],
    amenities: [],
  });
  const router = useRouter();
  useEffect(() => {
    if (data) setProfileData(data);
  }, [data]);
  const submitHandler = async () => {
    setLoader(true);
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        body: JSON.stringify(profileData),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.status === "failed") {
        toast.error(data.message);
      } else {
        toast.success(data.message);
        router.refresh();
      }
    } catch (error) {
      toast.error("مشکلی پیش آمده");
    } finally {
      setLoader(false);
    }
  };
  const editHandler = async () => {
    setLoader(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        body: JSON.stringify(profileData),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.status === "failed") {
        toast.error(data.message);
      } else {
        toast.success(data.message);
        router.refresh();
      }
    } catch (error) {
      toast.error("مشکلی پیش آمده");
    } finally {
      setLoader(false);
    }
  };
  return (
    <div className="flex items-center justify-center flex-col gap-4">
      <h3 className="w-lg text-center bg-blue-300 rounded-md py-2 text-white text-2xl">
        {data ? "ویرایش آگهی" : "یک آگهی ثبت کنید"}
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <TextInput
          title="عنوان آگهی"
          name="title"
          profileData={profileData}
          setProfileData={setProfileData}
        />
        <TextInput
          title="آدرس"
          name="location"
          profileData={profileData}
          setProfileData={setProfileData}
        />
        <TextInput
          title="شماره تماس"
          name="phone"
          profileData={profileData}
          setProfileData={setProfileData}
        />
        <TextInput
          title="قیمت(تومان)"
          name="price"
          profileData={profileData}
          setProfileData={setProfileData}
        />
        <TextInput
          title="بنگاه"
          name="realState"
          profileData={profileData}
          setProfileData={setProfileData}
        />
      </div>
      <div className="w-104">
        <TextInput
          title="توضیحات"
          name="description"
          profileData={profileData}
          setProfileData={setProfileData}
          textarea={true}
        />
      </div>
      <RadioListBtns
        profileData={profileData}
        setProfileData={setProfileData}
      />
      <TextList
        title="امکانات رفاهی"
        profileData={profileData}
        setProfileData={setProfileData}
        type="amenities"
      />
      <TextList
        title="قوانین"
        profileData={profileData}
        setProfileData={setProfileData}
        type="rules"
      />
      <CustomDatePicker
        profileData={profileData}
        setProfileData={setProfileData}
      />
      <div className="w-104">
        <SubmitAdvert
          submitHandler={submitHandler}
          editHandler={editHandler}
          loader={loader}
          data={data}
        />
      </div>
      <Toaster />
    </div>
  );
}

export default AddProfilePage;
