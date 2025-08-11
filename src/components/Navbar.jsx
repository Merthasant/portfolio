import { Children, useState } from "react";
import navLinks from "../assets/data/navLinks.json";
import { Menu, X ,Moon, Sun} from "lucide-react";
import ResponsiveMenu from "./ResponsiveMenu";

export default function Navbar({isDark,setIsDark}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-background shadow-theme z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="text-xl font-bold text-secondary">
          MerthaSant
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-secondary hover:text-primary transition"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>


        <div className="flex gap-3">
        {/* theme change */}
        <ButtonEvent onClick={setIsDark}>
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </ButtonEvent>
        {/* Mobile Menu Button */}
        <ButtonEvent className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </ButtonEvent>

        </div>
      </div>

      {/* Mobile Menu */}
      <ResponsiveMenu setIsOpen={setIsOpen} isOpen={isOpen}/>
    </nav>
  );
}


function ButtonEvent({children,onClick,className}) {
  return (
    <button onClick={onClick}
          className={`${className} p-2 rounded hover:bg-secondary hover:text-primary shadow-theme outline-secondary text-secondary cursor-pointer`}
          >
          {children}
        </button>
  )
}