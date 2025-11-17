import ebookMockup from "@/assets/ebook-mockup.jpg";
import { CheckCircle2 } from "lucide-react";

export const OfferSection = () => {
  return (
    <section id="oferta" className="py-16 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-foreground mb-6">
              Conheça o Método Pudim da Barriga Lisa
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Um mini eBook com 10 receitas de sobremesas anti-inflamatórias criadas 
              especialmente para mães no pós-parto.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <img 
                src={ebookMockup} 
                alt="eBook Método Pudim da Barriga Lisa" 
                className="rounded-3xl shadow-card w-full h-auto"
              />
            </div>
            <div className="space-y-6 text-center">
              <p className="text-lg text-muted-foreground">
                São doces que ajudam a secar barriga, controlar a vontade por açúcar 
                e trazer prazer real à sua rotina.
              </p>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground">Como Funciona:</h3>
                <div className="grid gap-4">
                  {[
                    "Escolha uma das receitas práticas e rápidas",
                    "Faça com ingredientes simples que você já tem",
                    "Coma com prazer — e sem medo",
                    "Sinta mais leveza, saciedade e autoestima",
                    "Continue sua transformação com apoio real"
                  ].map((step, index) => (
                    <div 
                      key={index} 
                      className="bg-card p-6 rounded-2xl shadow-card flex items-center gap-4 transition-smooth hover:shadow-soft hover:-translate-y-1 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      </div>
                      <p className="text-foreground text-left font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
