import {
  Apple,
  DumbbellIcon,
  Heart,
  LucideFeather,
  ShoppingBag,
  VenetianMaskIcon,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

/* =====================================================
   TYPES
===================================================== */

type Category = {
  name: string;
  icon: LucideIcon;
};

/* =====================================================
   DATA
===================================================== */

const categories: Category[] = [
  { name: "Gastronomia", icon: Apple },
  { name: "Fitness", icon: DumbbellIcon },
  { name: "Bem-estar", icon: LucideFeather },
  { name: "Varejo", icon: ShoppingBag },
  { name: "Lazer", icon: VenetianMaskIcon },
  { name: "Saúde", icon: Heart },
];

/* =====================================================
   CATEGORY ITEM
===================================================== */

const CategoryItem = ({ name, icon: Icon }: Category) => {
  return (
    <motion.li
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="group cursor-pointer bg-slate-800 hover:bg-primary transition-all p-6 rounded-2xl text-center flex flex-col items-center gap-3"
    >
      <Icon className="size-8 transition-colors group-hover:text-white" />
      <span className="font-bold">{name}</span>
    </motion.li>
  );
};

/* =====================================================
   CATEGORY LIST
===================================================== */

const CategoryList = () => {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <CategoryItem key={category.name} {...category} />
      ))}
    </ul>
  );
};

/* =====================================================
   MAIN SECTION
===================================================== */

export const Categories = () => {
  return (
    <section className="py-20 bg-slate-900 text-white mb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Categorias para todos os gostos
          </h2>
          <p className="text-slate-400">
            Economize no que você já consome diariamente.
          </p>
        </div>

        <CategoryList />
      </div>
    </section>
  );
};
