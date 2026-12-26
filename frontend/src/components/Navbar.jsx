import { useState } from "react";
import { ShieldCheck, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
    setIsOpen(false);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (

    <nav className="bg-slate-950 border-b
                    border-slate-800 text-white">

      <div className="max-w-7xl mx-auto
                      px-4 sm:px-6 py-4
                      flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >

          <ShieldCheck
            className="w-7 h-7 sm:w-8 sm:h-8
                       text-blue-400"
          />

          <h1 className="text-xl sm:text-2xl font-bold">
            Job<span className="text-blue-400">Shield</span>
          </h1>

        </a>


        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          <a
            href="#home"
            className="hover:text-blue-400 transition-colors"
          >
            Home
          </a>

          <a
            href="#features"
            className="hover:text-blue-400 transition-colors"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="hover:text-blue-400 transition-colors"
          >
            How It Works
          </a>

          <button
            type="button"
            onClick={handleLoginClick}
            className="bg-blue-600 hover:bg-blue-700
                       px-5 py-2 rounded-lg
                       cursor-pointer transition-colors"
          >
            Login
          </button>

        </div>


        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="md:hidden flex items-center
                     justify-center w-11 h-11
                     rounded-lg hover:bg-slate-800
                     focus-visible:ring-2
                     focus-visible:ring-blue-400
                     cursor-pointer transition-colors"
        >

          {isOpen ? <X size={26} /> : <Menu size={26} />}

        </button>

      </div>


      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="md:hidden border-t border-slate-800"
      >

        <div className="flex flex-col gap-2 px-4 py-4">

          <a
            href="#home"
            onClick={closeMenu}
            className="px-4 py-3 rounded-lg
                       hover:bg-slate-800
                       hover:text-blue-400 transition-colors"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={closeMenu}
            className="px-4 py-3 rounded-lg
                       hover:bg-slate-800
                       hover:text-blue-400 transition-colors"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            onClick={closeMenu}
            className="px-4 py-3 rounded-lg
                       hover:bg-slate-800
                       hover:text-blue-400 transition-colors"
          >
            How It Works
          </a>

          <button
            type="button"
            onClick={handleLoginClick}
            className="w-full mt-2 bg-blue-600
                       hover:bg-blue-700 py-3
                       rounded-lg text-center font-medium
                       cursor-pointer transition-colors"
          >
            Login
          </button>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;