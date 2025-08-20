import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
function CustomDatePicker({ profileData, setProfileData }) {
  const changeHandler = (e) => {
    const date = new Date(e);
    setProfileData({ ...setProfileData, constructionDate: date });
  };
  return (
    <div>
      <h3 className="w-lg text-center bg-blue-300 rounded-md py-2 text-white text-2xl">
        تاریخ ساخت بنا
      </h3>
      <div className="flex w-full justify-center py-8">
        <DatePicker
          value={profileData.constructionDate}
          calendar={persian}
          locale={persian_fa}
          calendarPosition="bottom-right"
          onChange={changeHandler}
        />
      </div>
    </div>
  );
}

export default CustomDatePicker;
