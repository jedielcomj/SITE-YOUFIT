import React from 'react';

// Selo único para o que o app ainda não tem. Discreto, mas legível. Ao ligar o recurso, é só tirar o selo.
export function EmBreve({ className = '' }: { className?: string }) {
  return <span className={`em-breve${className ? ` ${className}` : ''}`}>Em breve</span>;
}
