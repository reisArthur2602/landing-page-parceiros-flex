import { motion, easeOut } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* =====================================================
   ANIMATION VARIANTS
===================================================== */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const imageAnimation = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: easeOut },
  },
};

/* =====================================================
   HERO IMAGE
===================================================== */

const HeroBanner = () => {
  return (
    <motion.img
      src="./hero.png"
      width={616}
      height={616}
      alt="Ilustração mostrando economia com descontos"
      variants={imageAnimation}
      initial="hidden"
      whileInView="visible"
      whileHover={{ scale: 1.05, rotate: 2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      viewport={{ once: true }}
      className="cursor-pointer"
    />
  );
};

/* =====================================================
   HERO
===================================================== */

export const Hero = () => {
  return (
    <section className="wrapper my-24 grid gap-10 md:grid-cols-2 items-center">
      {/* TEXT CONTENT */}
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h1 variants={fadeUp}>
          Economize até
          <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF8E5E]">
            {" "}
            R$ 500 por mês
          </span>{" "}
          com descontos exclusivos
        </motion.h1>

        <motion.p variants={fadeUp}>
          Tenha acesso imediato à maior rede de parceiros do Brasil e comece a
          poupar em cada compra, do lazer à saúde.
        </motion.p>

        <button className="w-fit text-lg bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-primary/30 transition-all flex items-center gap-2">
          Quero meus descontos agora <ArrowRight size={20} />
        </button>
      </motion.div>

      {/* IMAGE */}
      <HeroBanner />
    </section>
  );
};
