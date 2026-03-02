import { SaveIcon, ShieldCheckIcon, UsersIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { easeOut, motion } from "framer-motion";

/* =====================================================
   TYPES
===================================================== */

type ValuePillarProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type ImpactBannerProps = {
  value: string;
  description: string;
};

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

const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

/* =====================================================
   VALUE PILLAR
===================================================== */

const ValuePillar = ({ icon: Icon, title, description }: ValuePillarProps) => {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.03 }}
      className="flex gap-4 items-start"
    >
      <div className="bg-white/10 p-3 rounded-xl">
        <Icon className="size-6" />
      </div>

      <div>
        <h6 className="text-xl font-bold mb-2">{title}</h6>
        <p className="text-white/60">{description}</p>
      </div>
    </motion.div>
  );
};

/* =====================================================
   IMPACT BANNER
===================================================== */

const ImpactBanner = ({ value, description }: ImpactBannerProps) => {
  return (
    <motion.div
      variants={fadeLeft}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20 text-center"
    >
      <p className="font-bold mb-2 uppercase tracking-widest text-white">
        Impacto na Comunidade
      </p>

      <div className="text-5xl sm:text-6xl font-black mb-4">{value}</div>

      <p className="text-xl text-white/60 italic">{description}</p>

      <div className="mt-8 flex justify-center -space-x-3">
        {[1, 2, 3, 4].map((img) => (
          <motion.img
            key={img}
            alt="Usuário"
            className="size-12 rounded-full border-2 border-primary object-cover"
            src={`https://i.pravatar.cc/100?img=${img}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: img * 0.1 }}
            viewport={{ once: true }}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="size-12 rounded-full bg-white text-primary flex items-center justify-center font-bold text-xs border-2 border-primary"
        >
          +10k
        </motion.div>
      </div>
    </motion.div>
  );
};

/* =====================================================
   MAIN COMPONENT
===================================================== */

export const ValueProposition = () => {
  const pillars = [
    {
      icon: SaveIcon,
      title: "Economia Recorrente",
      description:
        "Não é uma promoção passageira, é economia real todo mês no seu orçamento.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Benefícios Garantidos",
      description: "Parcerias verificadas e descontos exclusivos para membros.",
    },
    {
      icon: UsersIcon,
      title: "Comunidade Ativa",
      description:
        "Uma rede de pessoas economizando juntas e fortalecendo o comércio local.",
    },
  ];

  return (
    <section className="py-20 bg-primary mb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-10">
              Nossos pilares de entrega
            </motion.h2>

            <div className="space-y-8">
              {pillars.map((pillar, index) => (
                <ValuePillar key={index} {...pillar} />
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <ImpactBanner
            value="R$ 2.405.000"
            description="Economizados pelos nossos membros nos últimos 12 meses."
          />
        </div>
      </div>
    </section>
  );
};
