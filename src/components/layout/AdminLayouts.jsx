import Header from "./header/Header";
import Footer from "./footer/Footer";
import Sidebar from "./sidebar/Sidebar";
// import { useEffect } from "react";

const AdminLayout = ( { children } ) => {
    // const headerHeight = document.getElementById( 'header' ).offsetHeight;
    // const sidebarWidth = document.getElementById( 'sidebar' ).offsetWidth;
    
    return (
        <div className="bg-gray-100 dark:bg-gray-800 min-h-screen">
            <Header />
            <Sidebar />
            <div id="contentArea">
                {children}
            </div>
            <Footer />
        </div>
    );
};
export default AdminLayout;