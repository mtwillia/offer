import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQSection = () => {
  const faqs = [
    {
      question: "Isso serve mesmo para quem não tem tempo com o bebê?",
      answer: "Sim! Algumas receitas levam menos de 5 minutos e usam apenas 3 ingredientes. Perfeito para a rotina puxada de mãe."
    },
    {
      question: "Posso fazer mesmo sem saber cozinhar?",
      answer: "Claro! É tudo passo a passo, simples e direto. Mesmo quem nunca cozinhou consegue fazer."
    },
    {
      question: "Tenho intolerância a leite e glúten. Posso?",
      answer: "Sim. Todas as receitas são pensadas para serem anti-inflamatórias e leves, sem leite e sem glúten."
    },
    {
      question: "Preciso parar de comer tudo para funcionar?",
      answer: "Não. A proposta é reeducar o prazer com inteligência — e não com culpa. Você continua comendo o que gosta, mas de forma funcional."
    },
    {
      question: "E se eu não gostar?",
      answer: "Você pode pedir reembolso em até 7 dias. Sem letras miúdas, sem burocracia."
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-foreground text-center mb-12">
            Perguntas Frequentes
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-2xl shadow-card px-6 border-none"
              >
                <AccordionTrigger className="text-center font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-center">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
