import { Routes, Route, useLocation, matchPath, Navigate } from "react-router-dom";
import Navbar from '@/layout/Navbar';
import Home from '@/pages/Home';
import Footer from '@/layout/Footer';
import Admin from "@/pages/admin/Admin";
import Reviews from "@/pages/Reviews";
import Gallery from "@/pages/Gallery";
import MenuItemDetail from "@/pages/MenuItemDetail";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

function MenuRedirect() {
  const location = useLocation();

  return <Navigate to={`/${location.search}#menu`} replace />;
}

export default function App() {
  const location = useLocation();
  const hideNavFooter = ["/eupho-admin"].includes(location.pathname);
  const hideFooter = Boolean(matchPath({ path: "menu/:id", end: true }, location.pathname));

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuRedirect />} />
        <Route path="/menu/:id" element={<MenuItemDetail />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/eupho-admin" element={<Admin />} />
      </Routes>
      {!hideNavFooter && <ScrollToTopButton />}
      {!hideNavFooter && !hideFooter && <Footer />}
    </>
  )
}
