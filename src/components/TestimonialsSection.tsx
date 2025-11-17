import { Star } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Amanda, 34 anos",
      text: "Eu chorava escondida por comer doce todo dia... agora como com prazer e estou voltando ao meu peso com amor próprio.",
      stars: 5
    },
    {
      name: "Juliana, 29 anos",
      text: "Nunca pensei que poderia emagrecer comendo sobremesa. As receitas são práticas e deliciosas!",
      stars: 5
    },
    {
      name: "Carolina, 32 anos",
      text: "Finalmente encontrei algo que funciona de verdade. Meu corpo está respondendo e eu me sinto feliz.",
      stars: 5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-foreground text-center mb-4">
            Mais de 1.200 Mães Já Provaram
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            E estão reeducando o corpo e o prazer com sobremesas reais
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-3xl shadow-card space-y-4"
              >
                <div className="flex gap-1">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-foreground">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
