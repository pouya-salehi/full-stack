import Header from "../constants/Header";
import Footer from "../constants/Footer";
function Layout({ children }) {
  return (
    <>
      <Header />
      <div className="min-h-screen">
        {children}
      </div>
      <Footer />
    </>
  );
}

export default Layout;
