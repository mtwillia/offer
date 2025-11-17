import { Button } from "@/components/ui/button";

export const CTASection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-display text-foreground">
            Você pode continuar vivendo entre culpa e compulsão…
          </h2>
          <p className="text-2xl text-muted-foreground font-semibold">
            Ou dar o primeiro passo para voltar a amar seu corpo — comendo doce.
          </p>
          <Button 
            onClick={scrollToOffer}
            size="lg" 
            variant="hero"
            className="text-lg px-8 py-6 h-auto"
          >
            Sim! Quero começar agora por R$1,99
          </Button>
        </div>
      </div>
    </section>
  );
};
