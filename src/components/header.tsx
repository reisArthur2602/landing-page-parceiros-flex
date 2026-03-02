import { Logo } from "./logo";
import { motion } from "framer-motion";

const LINKS = [
  { name: "Categorias", href: "#categorias" },
  { name: "Parceiros", href: "#parceiros" },
  { name: "Planos", href: "#planos" },
];

export const Header = () => {
  return (
    <header className=" w-full backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-24  px-4 sm:px-6">
        <Logo />

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map(({ href, name }) => (
            <motion.a
              href={href}
              key={name}
              className="text-sm font-semibold text-slate-700 hover:text-primary transition-colors relative"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {name}
              <motion.span
                className="absolute left-0 -bottom-1 w-full h-[2px] bg-primary rounded-full origin-left scale-x-0"
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </motion.a>
          ))}
        </nav>

        {/* CTA BUTTON */}
        <motion.a
          href="#parceiros"
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-primary/20 cursor-pointer transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Conheça nossos parceiros
        </motion.a>
      </div>
    </header>
  );
};
