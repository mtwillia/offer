export const FooterSection = () => {
  return (
    <footer className="bg-secondary py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8 text-center">
            <div>
              <h3 className="font-bold text-foreground mb-4">Método Pudim da Barriga Lisa</h3>
              <p className="text-muted-foreground text-sm">
                Reeducar o corpo e o prazer de mães no pós-parto, com leveza, sabor e autoestima.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-smooth">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Suporte / Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Selos de Confiança</h4>
              <div className="flex flex-wrap gap-3 justify-center">
                <div className="bg-card px-4 py-2 rounded-lg text-xs font-medium text-primary border border-primary/20">
                  100% Natural
                </div>
                <div className="bg-card px-4 py-2 rounded-lg text-xs font-medium text-primary border border-primary/20">
                  Por Mães
                </div>
                <div className="bg-card px-4 py-2 rounded-lg text-xs font-medium text-primary border border-primary/20">
                  Anti-Inflamatório
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Método Pudim da Barriga Lisa. Todos os direitos reservados.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Mais de 1.200 mães impactadas. Desenvolvido por especialistas em nutrição funcional e psicologia alimentar.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
