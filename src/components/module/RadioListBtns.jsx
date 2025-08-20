function RadioListBtns({ profileData, setProfileData }) {
  const { category } = profileData;
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };
  return (
    <div className="py-4 flex flex-col gap-8">
      <h3 className="w-lg text-center bg-blue-300 rounded-md py-2 text-white text-2xl">
        دسته بندی
      </h3>
      <div className="w-full flex justify-center">
        <div className="w-104 grid grid-cols-4 gap-4">
          <label
            htmlFor="villa"
            className="bg-slate-200 flex justify-between items-center px-2 rounded-md py-1"
          >
            ویلا
            <input
              type="radio"
              id="villa"
              name="category"
              value="villa"
              checked={category === "villa"}
              onChange={changeHandler}
            />
          </label>
          <label
            htmlFor="apartment"
            className="bg-slate-200 flex justify-between items-center px-2 rounded-md py-1"
          >
            آپارتمان
            <input
              type="radio"
              id="apartment"
              name="category"
              value="apartment"
              checked={category === "apartment"}
              onChange={changeHandler}
            />
          </label>
          <label
            htmlFor="store"
            className="bg-slate-200 flex justify-between items-center px-2 rounded-md py-1"
          >
            مغازه
            <input
              type="radio"
              id="store"
              name="category"
              value="store"
              checked={category === "store"}
              onChange={changeHandler}
            />
          </label>
          <label
            htmlFor="office"
            className="bg-slate-200 flex justify-between items-center px-2 rounded-md py-1"
          >
            دفتر
            <input
              type="radio"
              id="office"
              name="category"
              value="office"
              checked={category === "office"}
              onChange={changeHandler}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

export default RadioListBtns;
