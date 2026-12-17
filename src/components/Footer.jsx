import { Link } from "react-router-dom";
import { BookOpen, Mail, ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#102b46] text-white pt-14 pb-6">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={25} />
              <span className="text-2xl font-bold">SkillAid</span>
            </div>

            <p className="text-slate-300 leading-7 max-w-sm">
              Discover free learning resources, develop practical skills and
              take the next step in your learning journey.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>

            <div className="flex flex-col gap-3 text-slate-300">
              <Link to="/explore" className="hover:text-white">Explore Resources</Link>
              <Link to="/categories" className="hover:text-white">Categories</Link>
              <Link to="/my-learning" className="hover:text-white">My Learning</Link>
              <Link to="/about" className="hover:text-white">About Us</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>

            <Link
              to="/contact"
              className="flex items-center gap-2 text-slate-300 hover:text-white"
            >
              <Mail size={18} />
              Contact our team
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-600 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-300">
          <p>© {new Date().getFullYear()} SkillAid. All rights reserved.</p>

          <a href="#top" className="flex items-center gap-2 hover:text-white">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;