import React from 'react';
import { IconArrowRight } from './Icons';
import {
  AlarmClock, Calendar, ClipboardList, Cloud, FileSpreadsheet, FileText, Mail, MessageCircle,
  NotebookPen, PlayCircle, Printer, Ruler, StickyNote, Calculator,
} from 'lucide-react';
import { PRO } from '../config';

interface FloatingApp {
  name: string;
  Icon: React.ComponentType;
  x: string;
  y: string;
  xm: string;
  ym: string;
  r: string;
  d: string;
  b: string;
  c: string;
}

const FLOATING_APPS: FloatingApp[] = [
  {
    name: 'Planilha',
    Icon: FileSpreadsheet,
    x: '-390px',
    y: '-150px',
    xm: '-110px',
    ym: '-165px',
    r: '-8deg',
    d: '0s',
    b: '0s',
    c: '#FF6B6B',
  },
  {
    name: 'Calculadora',
    Icon: Calculator,
    x: '-205px',
    y: '-190px',
    xm: '-42px',
    ym: '-78px',
    r: '6deg',
    d: '0.012s',
    b: '0.33s',
    c: '#8B5CF6',
  },
  {
    name: 'Texto',
    Icon: FileText,
    x: '10px',
    y: '-200px',
    xm: '42px',
    ym: '-78px',
    r: '-4deg',
    d: '0.024s',
    b: '0.66s',
    c: '#F59E0B',
  },
  {
    name: 'Impresso',
    Icon: Printer,
    x: '225px',
    y: '-175px',
    xm: '0px',
    ym: '-190px',
    r: '9deg',
    d: '0.036s',
    b: '0.99s',
    c: '#EC4899',
  },
  {
    name: 'Formulário',
    Icon: ClipboardList,
    x: '400px',
    y: '-160px',
    xm: '110px',
    ym: '-165px',
    r: '-6deg',
    d: '0.048s',
    b: '1.32s',
    c: '#06B6D4',
  },
  {
    name: 'Conversa',
    Icon: MessageCircle,
    x: '-100px',
    y: '115px',
    xm: '-42px',
    ym: '82px',
    r: '5deg',
    d: '0.06s',
    b: '0s',
    c: '#F97316',
  },
  {
    name: 'PDF',
    Icon: StickyNote,
    x: '100px',
    y: '115px',
    xm: '42px',
    ym: '82px',
    r: '-10deg',
    d: '0.072s',
    b: '0.33s',
    c: '#6366F1',
  },
  {
    name: 'Arquivos',
    Icon: Cloud,
    x: '250px',
    y: '25px',
    xm: '135px',
    ym: '65px',
    r: '7deg',
    d: '0.084s',
    b: '0.66s',
    c: '#14B8A6',
  },
  {
    name: 'Agenda',
    Icon: Calendar,
    x: '455px',
    y: '-15px',
    xm: '135px',
    ym: '-35px',
    r: '-5deg',
    d: '0.096s',
    b: '0.99s',
    c: '#A855F7',
  },
  {
    name: 'Caderno',
    Icon: NotebookPen,
    x: '-320px',
    y: '185px',
    xm: '-95px',
    ym: '182px',
    r: '8deg',
    d: '0.108s',
    b: '1.32s',
    c: '#EAB308',
  },
  {
    name: 'Cronômetro',
    Icon: AlarmClock,
    x: '-440px',
    y: '20px',
    xm: '-135px',
    ym: '-35px',
    r: '-6deg',
    d: '0.12s',
    b: '0s',
    c: '#3B82F6',
  },
  {
    name: 'Medidas',
    Icon: Ruler,
    x: '-250px',
    y: '30px',
    xm: '-135px',
    ym: '65px',
    r: '7deg',
    d: '0.132s',
    b: '0.33s',
    c: '#FF6200',
  },
  {
    name: 'E-mail',
    Icon: Mail,
    x: '260px',
    y: '185px',
    xm: '95px',
    ym: '182px',
    r: '4deg',
    d: '0.144s',
    b: '0.66s',
    c: '#F43F5E',
  },
  {
    name: 'Vídeo solto',
    Icon: PlayCircle,
    x: '400px',
    y: '145px',
    xm: '0px',
    ym: '182px',
    r: '-3deg',
    d: '0.156s',
    b: '0.99s',
    c: '#00B1EA',
  },
];

export function Apps() {
  return (
    <section className="apps" id="recursos">
      <div className="topo" id="apps">
        <span className="selo">Um app no lugar de vários</span>
        <h2>
          {PRO ? 'Aluno em ' : 'Treino em '}
          <span className="realce">{PRO ? 'planilha' : 'print de tela'}</span>?
        </h2>
        <p>
          {PRO
            ? 'Planilha de alunos, PDF para o treino, mensagem perdida e agenda no caderno. O YouFit reúne os alunos e os treinos em um painel.'
            : 'Foto da ficha, vídeo salvo em outro lugar, carga anotada no bloco de notas. O YouFit junta o seu treino em um lugar só.'}
        </p>
      </div>

      <div className="palco" aria-hidden="true">
        <span className="brilho" />

        {FLOATING_APPS.map((item) => (
          <div
            key={item.name}
            className="app"
            style={
              {
                '--x': item.x,
                '--y': item.y,
                '--xm': item.xm,
                '--ym': item.ym,
                '--r': item.r,
                '--d': item.d,
                '--b': item.b,
                '--c': item.c,
              } as React.CSSProperties
            }
          >
            <span className="bloco">
              <item.Icon />
            </span>
            <span className="nome">{item.name}</span>
          </div>
        ))}

        <div className="contador">
          <strong>Bagunça</strong>
        </div>

        <div className="centro">
          <img
            src="/images/youfit-logo-tagline.webp"
            alt="YouFit - Sua evolução, nosso foco"
            width={260}
            height={54}
            loading="lazy"
            decoding="async"
          />
          <span className="legenda">Tudo num app só</span>
        </div>
      </div>

      <p className="conta">
        <s>Tudo espalhado</s>
        <IconArrowRight />
        <strong>1 YouFit</strong>
      </p>
    </section>
  );
}
