import Link from "next/link";
import Image from "next/image";
function CategoryCard({ name, title }) {
  return (
    <div className="bg-inherit shadow-2xl shadow-black/10 w-fit p-2 flex flex-col justify-center text-center rounded-md overflow-hidden group">
      <Link href={`/buy-residential?category=${name}`}>
        <Image
          src={`/images/${name}.png`}
          alt={title}
          width={240}
          height={144}
          className="rounded-md transition ease-in-out duration-750 hover:scale-120"
          priority={true}
        />
        <p className="py-4 text-gray-400">{title}</p>
      </Link>
    </div>
  );
}

export default CategoryCard;
