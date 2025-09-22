import Topbar from "../Layout/Topbar";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="w-full shadow-md sticky top-0 bg-white z-50">
      <Topbar></Topbar>
      {/* Navbar component can be added here */}
      <Navbar/>
    </header>
  );
}
