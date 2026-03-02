import { Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

/* =====================================================
   TYPES
===================================================== */

type Testimonial = {
  id: number;
  name: string;
  location: string;
  image: string;
  content: string;
  rating: number;
};

/* =====================================================
   STAR RATING
===================================================== */

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1 text-yellow-500 mb-4">
    {Array.from({ length: rating }).map((_, index) => (
      <Star key={index} size={16} fill="currentColor" />
    ))}
  </div>
);

/* =====================================================
   CARD
===================================================== */

const TestimonialCard = ({
  name,
  location,
  image,
  content,
  rating,
}: Testimonial) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 h-full hover:scale-105 transition-all duration-300">
    <StarRating rating={rating} />

    <p className="text-sm text-slate-600 mb-6 italic">"{content}"</p>

    <div className="flex items-center gap-3">
      <img
        alt={name}
        className="size-10 rounded-full object-cover"
        src={image}
      />
      <div>
        <div className="text-sm font-bold">{name}</div>
        <div className="text-xs opacity-60">{location}</div>
      </div>
    </div>
  </div>
);

/* =====================================================
   MAIN
===================================================== */

export const Depoiments = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Mariana Silva",
      location: "São Paulo, SP",
      image: "https://i.pravatar.cc/100?img=5",
      rating: 5,
      content:
        "O clube se pagou na primeira semana! Economizei muito em farmácia e cinema.",
    },
    {
      id: 2,
      name: "Ricardo Mello",
      location: "Curitiba, PR",
      image: "https://i.pravatar.cc/100?img=6",
      rating: 5,
      content:
        "Uso muito para jantar fora com minha esposa. Os descontos são ótimos.",
    },
    {
      id: 3,
      name: "Carla Peixoto",
      location: "Belo Horizonte, MG",
      image: "https://i.pravatar.cc/100?img=7",
      rating: 5,
      content:
        "A área do membro é super fácil de usar. Já recomendei para toda minha família.",
    },
    {
      id: 4,
      name: "João Pedro",
      location: "Porto Alegre, RS",
      image: "https://i.pravatar.cc/100?img=8",
      rating: 5,
      content: "Economizo no mínimo R$ 300 todos os meses.",
    },
    {
      id: 5,
      name: "Fernanda Lima",
      location: "Salvador, BA",
      image: "https://i.pravatar.cc/100?img=9",
      rating: 5,
      content:
        "Já virou parte da minha rotina usar o clube antes de qualquer compra.",
    },
  ];

  // Plugin de autoplay
  const autoplay = useRef(
    Autoplay({
      delay: 1800,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
    }),
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [autoplay.current],
  );

  return (
    <section className="wrapper mb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-black mb-4">
          Quem usa, recomenda
        </h2>
        <p className="text-slate-400">
          Histórias reais de membros que transformaram sua vida financeira.
        </p>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="
                flex-[0_0_100%] 
                sm:flex-[0_0_50%] 
                lg:flex-[0_0_25%]
              "
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
