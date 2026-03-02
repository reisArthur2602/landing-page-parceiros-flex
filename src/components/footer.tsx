import React from "react";
import { Logo } from "./logo";

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-slate-100 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo />
          <div className="text-slate-400 text-sm">
            © 2024 Clube de Descontos Brasil. Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#parceiros"
            >
              Parceiros
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#"
            >
              Termos de Uso
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#parceiros"
            >
              Parceiros
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#"
            >
              Privacidade
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#parceiros"
            >
              Parceiros
            </a>
            <a
              className="text-slate-400 hover:text-primary transition-colors"
              href="#"
            >
              Contato
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
