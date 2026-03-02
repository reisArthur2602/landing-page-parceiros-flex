import { Lock, Shield, VerifiedIcon } from "lucide-react";
import { easeOut, motion } from "framer-motion";
import type { ReactNode } from "react";

/* =====================================================
   ANIMATION VARIANTS
===================================================== */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const containerStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* =====================================================
   BACKGROUND DECORATION
===================================================== */

const SectionBackground = () => (
  <>
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-24 -left-24 size-96 bg-primary/10 rounded-full blur-3xl"
    />
    <motion.div
      animate={{ y: [0, 20, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -bottom-24 -right-24 size-96 bg-primary/10 rounded-full blur-3xl"
    />
  </>
);

/* =====================================================
   FORM
===================================================== */

const CTAForm = () => (
  <motion.form
    variants={containerStagger}
    className="flex flex-col 
    gap-4 max-w-xl mx-auto mb-8"
  >
    <motion.input
      variants={fadeUp}
      whileFocus={{ scale: 1.02 }}
      className="flex-1 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-primary focus:border-primary px-5 py-4 outline-none"
      placeholder="Seu nome"
      type="text"
    />
    <motion.input
      variants={fadeUp}
      whileFocus={{ scale: 1.02 }}
      className="flex-1 rounded-xl bg-white/5 border border-white/10 text-white focus:ring-primary focus:border-primary px-5 py-4 outline-none"
      placeholder="Seu melhor e-mail"
      type="email"
    />
    <motion.button
      variants={fadeUp}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-primary/40 whitespace-nowrap"
      type="submit"
    >
      Entrar em Contato
    </motion.button>
  </motion.form>
);

/* =====================================================
   TRUST BADGE
===================================================== */

type TrustBadgeProps = {
  icon: ReactNode;
  label: string;
};

const TrustBadge = ({ icon, label }: TrustBadgeProps) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ scale: 1.05 }}
    className="flex items-center gap-2"
  >
    {icon}
    <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
  </motion.div>
);

/* =====================================================
   MAIN CTA
===================================================== */

export const CTA = () => {
  const badges: TrustBadgeProps[] = [
    { icon: <Lock className="size-5" />, label: "Site Seguro" },
    { icon: <VerifiedIcon className="size-5" />, label: "Dados Protegidos" },
    { icon: <Shield className="size-5" />, label: "Garantia 7 Dias" },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <SectionBackground />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerStagger}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        <motion.h2
          variants={fadeUp}
          className="text-4xl sm:text-5xl font-black text-white mb-6"
        >
          Seja Flex hoje mesmo
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto"
        >
          Não deixe para amanhã o dinheiro que você pode poupar hoje. Junte-se
          aos mais de 10 mil membros satisfeitos.
        </motion.p>

        <CTAForm />

        <motion.div
          variants={containerStagger}
          className="flex flex-wrap justify-center items-center gap-8 text-slate-500 opacity-60"
        >
          {badges.map((badge, index) => (
            <TrustBadge key={index} {...badge} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
