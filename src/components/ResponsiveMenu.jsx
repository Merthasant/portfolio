import navLinks from "../assets/data/navLinks.json";

export default function ResponsiveMenu({ setIsOpen,isOpen }) {
  return (
    <div className={`md:hidden ${isOpen ? 'max-h-96':'max-h-0'} bg-background overflow-hidden transition-all duration-500 ease-initial`}>
      <ul className="flex flex-col space-y-3">
        {navLinks.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              className="block text-secondary px-4 py-3 hover:text-primary transition hover:bg-secondary"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
