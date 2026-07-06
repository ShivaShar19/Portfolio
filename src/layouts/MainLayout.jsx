import { useState, useEffect } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function MainLayout({ children }) {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") !== "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-[#030712] text-white text-sm"
          : "min-h-screen bg-white text-gray-900 text-sm"
      }
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

export default MainLayout;