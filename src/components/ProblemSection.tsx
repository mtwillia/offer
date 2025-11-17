import problemImage from "@/assets/problem-image.jpg";

export const ProblemSection = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={problemImage} 
              alt="Mãe cansada enfrentando dilemas com alimentação" 
              className="rounded-3xl shadow-card w-full h-auto"
            />
          </div>
          <div className="order-1 lg:order-2 space-y-6 text-center">
            <h2 className="font-display text-foreground">
              Você se sente presa em um ciclo impossível?
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p className="leading-relaxed">
                Você se olha no espelho e sente que perdeu sua identidade.
              </p>
              <p className="leading-relaxed">
                Seu corpo mudou, o tempo sumiu e o doce virou sua válvula de escape — 
                seguido de culpa e frustração.
              </p>
              <p className="leading-relaxed font-semibold text-foreground">
                Você já tentou cortar o açúcar, mas vive em guerra com sua vontade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
