import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  Lock,
  TrendingUp,
  ArrowRight,
  DollarSign,
  UserCheck,
  Laptop,
} from "lucide-react";

function LandingPage() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#070B19] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="text-2xl font-black text-emerald-400 leading-none">
              X
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              XPDay
            </span>
          </button>

          <nav className="hidden sm:flex items-center gap-7 text-sm text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection("recursos")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Recursos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("recursos")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Depoimentos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("recursos")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Preços
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("recursos")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 lg:py-16">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-10">
          Construa sua carreira{" "}
          <span className="text-emerald-400">um dia por vez</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Texto e CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              O XPDay nasceu para quebrar o ciclo da “falta de experiência”.
              Aqui, o desenvolvedor júnior conquista experiência real através de
              microtarefas diárias, validando suas habilidades e construindo um
              portfólio sólido enquanto é recompensado pelo trabalho.
            </p>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Para as empresas, é a chance de descobrir talentos genuínos e
              contar com profissionais disponíveis em qualquer momento para
              executar tarefas específicas com agilidade e segurança. O XPDay
              conecta oportunidades reais a quem tem vontade de crescer — um dia
              por vez.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate("/auth")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-[#070B19] font-bold text-sm tracking-wide transition-colors cursor-pointer"
              >
                ENTRAR COMO PROFISSIONAL
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate("/auth")}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 font-bold text-sm tracking-wide transition-colors cursor-pointer"
              >
                ENTRAR COMO EMPRESA
              </button>
            </div>
          </div>

          {/* Card ilustrativo */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0E1628] border border-white/10 p-6 shadow-xl">
              <h2 className="text-center text-lg font-bold text-white mb-6">
                Transparência e valorização
                <br />
                em cada tarefa
              </h2>

              <div className="grid grid-cols-3 gap-3 items-center text-center">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Empresa
                  </span>
                  <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-indigo-300" />
                  </div>
                  <span className="text-[11px] leading-tight text-slate-400 bg-white/5 rounded-md px-2 py-1.5">
                    Acesso instantâneo a profissionais
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="w-full rounded-xl bg-[#162038] border border-indigo-400/30 p-3 flex flex-col items-center gap-1.5">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                    </div>
                    <span className="text-xs font-bold text-white">
                      Plataforma XPDay
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Profissional
                  </span>
                  <div className="w-12 h-12 rounded-full bg-violet-500/20 border border-violet-400/30 flex items-center justify-center">
                    <Laptop className="w-6 h-6 text-violet-300" />
                  </div>
                  <span className="text-[11px] leading-tight text-slate-400 bg-white/5 rounded-md px-2 py-1.5">
                    Tarefas pagas por tarefa concluída
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                <span>Plataforma XPDay</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cards inferiores */}
        <section
          id="recursos"
          className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          <div className="rounded-xl bg-[#0B1120] border border-white/10 p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white capitalize">Velocidade</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Aqui o seu projeto sempre encontrará um profissional disponível.
            </p>
          </div>

          <div className="rounded-xl bg-[#0B1120] border border-white/10 p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <Lock className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-white capitalize">Segurança</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Confiança em cada conexão. Empresas e profissionais verificados.
            </p>
          </div>

          <div className="rounded-xl bg-[#0B1120] border border-white/10 p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white">Experiência</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experiência que transforma. No XPDay, cada tarefa é uma
              oportunidade real.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LandingPage;
