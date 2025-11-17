import { CheckCircle2 } from "lucide-react";

export const BenefitsSection = () => {
  const benefits = [
    {
      title: "10 Receitas de Sobremesas Anti-inflamatórias",
      description: "Coma doce sem culpa e veja o inchaço sumir"
    },
    {
      title: "Ingredientes fáceis e baratos",
      description: "Você faz com o que tem em casa"
    },
    {
      title: "Rápidas de preparar",
      description: "Até 10 minutos de preparo para a rotina puxada de mãe"
    },
    {
      title: "Zero açúcar refinado, glúten ou leite inflamatório",
      description: "Adeus culpa, olá leveza"
    },
    {
      title: "Foco no emagrecimento e autoestima",
      description: "Resultados visíveis sem sofrimento"
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-foreground text-center mb-12">
            O Que Você Vai Receber
          </h2>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-2xl shadow-card flex flex-col items-center gap-4 transition-smooth hover:shadow-soft text-center"
              >
                <CheckCircle2 className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
