import { Search, ShoppingBagIcon } from "lucide-react";
import { type ComponentProps, useMemo, useState } from "react";
import { motion, AnimatePresence, easeOut } from "framer-motion";

/* =====================================================
   TYPES
===================================================== */

type Partner = {
  id: number;
  name: string;
  type: string;
  category: string;
};

/* =====================================================
   MOCK DATA
===================================================== */

const partnersData: Partner[] = [
  {
    id: 1,
    name: "Burger Town",
    type: "Local",
    category: "Gastronomia • Hamburgueria",
  },
  { id: 2, name: "Studio Fit", type: "Serviço", category: "Saúde • Academia" },
  {
    id: 3,
    name: "Tech Store",
    type: "Loja",
    category: "Tecnologia • Eletrônicos",
  },
  {
    id: 4,
    name: "Bella Moda",
    type: "Local",
    category: "Moda • Roupas Femininas",
  },
  {
    id: 5,
    name: "Cinema Plus",
    type: "Lazer",
    category: "Entretenimento • Cinema",
  },
  {
    id: 6,
    name: "Farmácia Vida",
    type: "Saúde",
    category: "Farmácia • Medicamentos",
  },
  {
    id: 7,
    name: "Super Mercado Bom",
    type: "Varejo",
    category: "Supermercado • Alimentos",
  },
  {
    id: 8,
    name: "Clínica Sorriso",
    type: "Saúde",
    category: "Odontologia • Clínica",
  },
];

/* =====================================================
   ANIMATION VARIANTS
===================================================== */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.2 },
  },
};

/* =====================================================
   SEARCH INPUT
===================================================== */

const SearchInput = (props: ComponentProps<"input">) => (
  <div className="relative grow sm:grow-0">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
    <input
      {...props}
      className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white w-full sm:w-72 focus:ring-primary focus:border-primary text-sm shadow-sm outline-none"
      placeholder="Buscar parceiro ou serviço"
    />
  </div>
);

/* =====================================================
   PARTNER CARD
===================================================== */

const PartnerCard = ({ name, type, category }: Partner) => {
  return (
    <motion.li
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer"
    >
      <div className="aspect-video bg-slate-100 flex items-center justify-center">
        <ShoppingBagIcon className="text-slate-300" />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-semibold">{name}</h4>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {type}
          </span>
        </div>

        <p className="text-xs text-slate-500 mb-4">{category}</p>

        <button className="w-full py-2.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-sm font-bold">
          Ver desconto
        </button>
      </div>
    </motion.li>
  );
};

/* =====================================================
   MAIN COMPONENT
===================================================== */

export const Partners = () => {
  const [search, setSearch] = useState("");

  const filteredPartners = useMemo(() => {
    return partnersData.filter((partner) =>
      `${partner.name} ${partner.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <section className="wrapper w-full mb-24">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 w-full">
        <div>
          <h2 className="text-2xl font-bold">Nossos Parceiros</h2>
          <p className="text-slate-400">
            Encontre os melhores descontos perto de você.
          </p>
        </div>

        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <motion.ul
        layout
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence>
          {filteredPartners.map((partner) => (
            <PartnerCard key={partner.id} {...partner} />
          ))}
        </AnimatePresence>
      </motion.ul>

      {filteredPartners.length === 0 && (
        <p className="text-center text-slate-400 mt-8">
          Nenhum parceiro encontrado.
        </p>
      )}
    </section>
  );
};
