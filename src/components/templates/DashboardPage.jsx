function DashboardPage({ createdAt }) {
  const joinDate = new Date(createdAt).toLocaleDateString("fa-IR");
  return (
    <div className="w-full flex justify-center items-center md:h-50 md:text-center lg:h-50 text-center">
      <div className="flex flex-col content-between justify-between h-full">
        <div>
          <h3>سلام 👋🏽</h3>
          <p>آگهی های خود را اینجا ثبت کنید</p>
        </div>
        <div>
          <h3>
            تاریخ عضویت <span>{joinDate}</span>
          </h3>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
