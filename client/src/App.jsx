import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from '@/layout/Navbar';
import Home from '@/pages/Home';
import Footer from '@/layout/Footer';
import Menu from "./pages/Menu";

export default function App() {
  const location = useLocation();
  const hideNavFooter = ["/eupho-admin"].includes(location.pathname);

  return (
      <>
        {!hideNavFooter && <Navbar />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/eupho-admin" element={<h1>Admin Page</h1>} />
        </Routes>
        {!hideNavFooter && <Footer />}
      </>
  )
}
