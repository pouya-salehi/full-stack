import { p2e } from "utils/helper/replaceNumber";
function TextInput({
  title,
  name,
  profileData,
  setProfileData,
  textarea = false,
}) {
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: p2e(value) });
  };
  return (
    <div className="border-b-1 border-b-black focus-within:border-b-slate-600 transition ease-linear mt-2">
      <p>{title}</p>
      {textarea ? (
        <textarea
          name={name}
          value={profileData[name]}
          onChange={changeHandler}
          className="bg-slate-50 w-full resize-none border-0 outline-none h-20 focus-within:bg-slate-100 transition ease-in rounded-md"
        />
      ) : (
        <input
          type="text"
          name={name}
          value={profileData[name]}
          onChange={changeHandler}
          className="outline-0 border-none bg-[#fcfcfc] py-1 px-4 focus-within:bg-slate-100 transition ease-in rounded-md"
        />
      )}
    </div>
  );
}

export default TextInput;
