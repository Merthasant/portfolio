import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-background py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        
        {/* Text */}
        <p className="text-sm">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="https://github.com/MerthaSant" target="_blank" rel="noopener noreferrer" className="hover:text-muted">
            <Github size={20} />
          </a>
          {/* <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-white">
            <Linkedin size={20} />
          </a> */}
          <a href="mailto:MerthaSant28@gmail.com" className="hover:text-muted">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
