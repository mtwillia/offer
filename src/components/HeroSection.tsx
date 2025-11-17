import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

export const HeroSection = () => {
  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="gradient-hero py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in text-center">
            <h1 className="font-display text-foreground leading-tight">
              Coma Sobremesa Todos os Dias e{" "}
              <span className="text-primary">Recupere Sua Barriga Lisa</span> Pós-Parto
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Descubra o método simples com doces anti-inflamatórios que aceleram o emagrecimento — 
              mesmo que você ache que precisa cortar todo o açúcar para ver resultados.
            </p>
            <div className="space-y-4 flex flex-col items-center">
              <Button 
                onClick={scrollToOffer}
                size="lg" 
                variant="hero"
                className="text-lg px-8 py-6 h-auto w-full sm:w-auto"
              >
                Quero Começar Agora por R$1,99
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                <span className="line-through">De R$47</span>{" "}
                <span className="text-primary font-semibold">por apenas R$1,99 por tempo limitado</span>
              </p>
            </div>
          </div>
          <div className="animate-fade-in">
            <img 
              src={heroImage} 
              alt="Mãe feliz com bebê e sobremesa saudável" 
              className="rounded-3xl shadow-card w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
