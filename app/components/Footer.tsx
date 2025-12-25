import { portfolioData } from "../data/portfolio";
import { FaHeart } from "react-icons/fa";

export default function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-lg mb-4">
            <span className="font-bold text-white">{personal.name}</span> -{" "}
            {personal.title}
          </p>
          <p className="flex items-center justify-center gap-2 text-sm">
            Made with <FaHeart className="text-red-500" /> using Next.js &
            Tailwind CSS
          </p>
          <p className="text-sm mt-2">© {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
