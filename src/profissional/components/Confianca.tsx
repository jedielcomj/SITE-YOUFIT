import React from 'react';
import { Award, CreditCard, ShieldCheck, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

interface TrustBadge {
  titulo: string;
  detalhe: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const TRUST_BADGES: TrustBadge[] = [
  {
    titulo: 'Sem loja de aplicativos',
    detalhe: 'O aluno instala pelo navegador do celular',
    Icon: Smartphone,
  },
  {
    titulo: 'Privacidade',
    detalhe: 'Termos de uso e política de privacidade publicados',
    Icon: ShieldCheck,
  },
  {
    titulo: 'Controle de mensalidades',
    detalhe: 'Vencimentos e atrasos num painel só',
    Icon: CreditCard,
  },
  {
    titulo: '7 Dias de Teste Grátis',
    detalhe: 'Sem fidelidade e cancele quando quiser',
    Icon: Award,
  },
];

export function Confianca() {
  return (
    <section className="confianca" aria-label="Selos de confiança e segurança">
      <div className="conteudo">
        <ul className="lista">
          {TRUST_BADGES.map(({ titulo, detalhe, Icon }, idx) => (
            <motion.li
              key={titulo}
              className="item"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="emblema" aria-hidden="true">
                <Icon className="icone" aria-hidden />
              </span>
              <div className="texto">
                <strong>{titulo}</strong>
                <span>{detalhe}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
