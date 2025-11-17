import { Heart, Sparkles, Shield } from "lucide-react";

export const DifferentialSection = () => {
  const differentials = [
    {
      icon: Heart,
      title: "Anti-inflamação Natural",
      description: "Receitas desenvolvidas especificamente para o pós-parto"
    },
    {
      icon: Sparkles,
      title: "Combate à Compulsão",
      description: "Sem cortar tudo, sem radical. Prazer com inteligência."
    },
    {
      icon: Shield,
      title: "Acolhimento Emocional",
      description: "Receitas afetivas que cuidam da mãe de verdade"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-foreground text-center mb-12">
            O Diferencial Único
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Ao contrário das receitas fit sem gosto ou dietas restritivas, 
            esse método foi criado com foco em:
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {differentials.map((item, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-3xl shadow-card text-center space-y-4 transition-smooth hover:shadow-soft hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-lg text-muted-foreground mt-12">
            Nada de radical. Tudo pensado para sua fase e sua realidade.
          </p>
        </div>
      </div>
    </section>
  );
};
