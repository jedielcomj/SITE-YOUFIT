import React from 'react';
import { Award, ClipboardList, Lock, PlayCircle, Smartphone, Users } from 'lucide-react';
import { PRO } from '../config';
import { motion } from 'motion/react';

interface TrustBadge {
  titulo: string;
  detalhe: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const TRUST_BADGES: TrustBadge[] = PRO
  ? [
      { titulo: 'Um painel só', detalhe: 'Todos os alunos reunidos', Icon: Users },
      { titulo: 'Precisam de você', detalhe: 'Mensalidade e aluno sem treinar', Icon: ClipboardList },
      { titulo: 'Sem loja', detalhe: 'O aluno instala pelo navegador', Icon: Smartphone },
      { titulo: 'Privacidade', detalhe: 'Termos e política publicados', Icon: Lock },
    ]
  : [
      { titulo: '14 dias grátis', detalhe: 'Para testar antes de assinar', Icon: Award },
      { titulo: 'Vídeos de execução', detalhe: 'Veja o movimento antes da série', Icon: PlayCircle },
      { titulo: 'Sem loja', detalhe: 'Instala pelo navegador do celular', Icon: Smartphone },
      { titulo: 'Privacidade', detalhe: 'Termos e política publicados', Icon: Lock },
    ];

export function Confianca() {
  return (
    <section className="confianca" aria-label="Destaques">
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
