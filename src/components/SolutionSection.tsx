import ingredientsImage from "@/assets/ingredients.jpg";

export const SolutionSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-display text-foreground">
            E se você pudesse <span className="text-primary">emagrecer sem abrir mão</span> da sobremesa?
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p className="leading-relaxed">
              Imagine comer um pudim leve e delicioso, que ajuda a secar barriga, 
              sem sabotagem e sem culpa.
            </p>
            <p className="leading-relaxed font-semibold text-foreground text-xl">
              Sim, é possível: doces inteligentes que trabalham a seu favor — 
              mesmo na rotina puxada do pós-parto.
            </p>
          </div>
          <div className="mt-12">
            <img 
              src={ingredientsImage} 
              alt="Ingredientes naturais para sobremesas saudáveis" 
              className="rounded-3xl shadow-card w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
