import { IoCheckmarkDoneOutline } from "react-icons/io5";
function ItemList({data}) {
  return (
    <>
      {data.length ? (
        <ul className="list-disc list-inside">
          {data.map((amenity, index) => (
            <li key={index} className="flex items-center gap-2">
              <IoCheckmarkDoneOutline />
              {amenity}
            </li>
          ))}
        </ul>
      ) : (
        <p>هیچ موردی ذکر نشده است</p>
      )}
    </>
  );
}

export default ItemList;
