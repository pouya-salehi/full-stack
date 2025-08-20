import { AiOutlineDelete } from "react-icons/ai";
import { MdOutlineLibraryAdd } from "react-icons/md";
function TextList({ title, profileData, setProfileData, type }) {
  const addHandler = (e) => {
    setProfileData({ ...profileData, [type]: [...profileData[type], ""] });
  };
  const changeHandler = (e, index) => {
    const { value } = e.target;
    const list = [...profileData[type]];
    list[index] = value;
    setProfileData({ ...profileData, [type]: list });
  };
  const deleteHandler = (index) => {
    const list = [...profileData[type]];
    list.splice(index, 1);
    setProfileData({ ...profileData, [type]: list });
  };
  return (
    <div className="py-4 flex flex-col gap-8">
      <div className="w-full flex justify-center">
        <div className="flex flex-col gap-2">
          <p>{title}</p>
          {profileData[type].map((i, index) => (
            <div
              key={index}
              className="w-sm flex items-center bg-slate-100 py-1 px-4 focus-within:bg-slate-200 transition ease-in rounded-md "
            >
              <input
                type="text"
                className="outline-0 border-none w-full"
                value={i}
                onChange={(e) => changeHandler(e, index)}
              />
              <button className="p-1" onClick={(e) => deleteHandler(index)}>
                <AiOutlineDelete className="text-rose-400" />
              </button>
            </div>
          ))}
          <button
            onClick={addHandler}
            className="flex items-center bg-blue-300 text-white text-xs gap-2 justify-center p-1 rounded-md w-fit"
          >
            <MdOutlineLibraryAdd />
            افزودن
          </button>
        </div>
      </div>
    </div>
  );
}

export default TextList;
