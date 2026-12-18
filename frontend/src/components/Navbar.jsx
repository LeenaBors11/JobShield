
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

  return (
    <nav className="bg-slate-950 border-b border-slate-800 text-white">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <ShieldCheck size={32} className="text-blue-400" />

          <h1 className="text-2xl font-bold">
            Job<span className="text-blue-400">Shield</span>
          </h1>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {/* Desktop Home Button */}
          <a
            href="#home"
            className="hover:text-blue-400 cursor-pointer"
          >
            Home
          </a>

          <a
            href="#features"
            className="hover:text-blue-400"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="hover:text-blue-400"
          >
            How It Works
          </a>

          <button
            type="button"
            onClick={handleLoginClick}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg cursor-pointer"
          >
            Login
          </button>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-5">

          {/* Mobile Home Button */}
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-400"
          >
            Home
          </a>

          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-400"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="hover:text-blue-400"
          >
            How It Works
          </a>

          <button
            type="button"
            onClick={handleLoginClick}
            className="bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-center cursor-pointer"
          >
            Login
          </button>

        </div>
      )}

    </nav>
  );
}

export default Navbar;


  


