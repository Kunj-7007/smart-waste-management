import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f5f7f5]">
      
      <Sidebar />

      <div className="ml-64 flex min-h-screen flex-col">
        
        <Header />

        <main className="flex-1 px-8 pb-8 pt-28">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;