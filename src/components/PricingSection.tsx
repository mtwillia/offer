import { Button } from "@/components/ui/button";
import { CheckCircle2, Sparkles } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";

export const PricingSection = () => {
  const basicPlan = [
    "Acesso ao eBook com 10 receitas anti-inflamatórias",
    "Comece sua transformação hoje mesmo"
  ];

  const completePlan = [
    "Tudo do plano básico",
    "4 bônus exclusivos para acelerar sua rotina",
    "Receitas de emergência",
    "Lista de compras organizada",
    "Doces noturnos especiais",
    "Suporte prioritário"
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-foreground text-center mb-6">
            Escolha Seu Plano
          </h2>
          <div className="text-center mb-8">
            <p className="text-lg text-muted-foreground mb-6">
              ⚠️ Essa condição especial é por tempo limitado
            </p>
            <CountdownTimer />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {/* Basic Plan */}
            <div className="bg-card p-8 rounded-3xl shadow-card space-y-6 text-center">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Plano Básico</h3>
                <div className="flex items-baseline gap-2 justify-center">
                  <span className="text-4xl font-bold text-primary">R$1,99</span>
                </div>
              </div>
              <ul className="space-y-3">
                {basicPlan.map((item, index) => (
                  <li key={index} className="flex items-center justify-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="hero" size="lg" className="w-full text-lg">
                Começar Agora
              </Button>
            </div>

            {/* Complete Plan */}
            <div className="bg-card p-8 rounded-3xl shadow-card border-2 border-primary relative space-y-6 text-center">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Mais Popular
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Plano Completo</h3>
                <div className="flex items-baseline gap-2 justify-center">
                  <span className="text-4xl font-bold text-primary">R$7,99</span>
                </div>
              </div>
              <ul className="space-y-3">
                {completePlan.map((item, index) => (
                  <li key={index} className="flex items-center justify-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="hero" size="lg" className="w-full text-lg">
                Começar Completo
              </Button>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-accent/30 p-6 rounded-2xl inline-block">
              <p className="text-lg font-semibold text-foreground mb-2">
                ✨ Garantia de 7 Dias
              </p>
              <p className="text-muted-foreground">
                Sem riscos. Se você não amar as receitas, devolvemos seu dinheiro. Sem burocracia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
