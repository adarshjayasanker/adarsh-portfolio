import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
    return(
        <>
            <Navbar/>
            <main id="main-content">
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
};

export default Layout;