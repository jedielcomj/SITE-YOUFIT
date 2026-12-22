# Página do profissional: frases que prometem algo que o app pode não fazer hoje

Lista SEM mudar nada na página (pedido de 19/12/2026). Base do "app hoje": CLAUDE.md do Software (alunos, fichas de treino, peso e avaliações, avisos, chat/IA, foto da refeição, cobrança do aluno avulso por Pix, vencimento). Onde está escrito "confirmar", eu não consegui provar nem desmentir pelo código: perguntar ao BACKEND.

## Sem equivalente no app (provável: tirar ou reescrever)
| Onde | Frase |
|---|---|
| Topo, Confiança, Perdas, Depoimentos | "7 dias grátis" / "7 Dias de Teste Grátis" (decisão do Jeh, 19/12: teste de 7 dias; confirmar que o app já dá 7 dias, hoje o servidor dá a semana PRO) |
| Topo, Apps | "Cobrança automática" |
| Confiança | "Pix & Cartão Automáticos: Cobrança recorrente sem taxa oculta" |
| Confiança | "Pagamento Seguro: Checkout criptografado com SSL 256-bit" (não há checkout próprio de cartão; confirmar) |
| Pay (seção inteira) | "O dinheiro do aluno cai sozinho na sua conta", "YouFit Pay", "saldo disponível e pendente", "pronto para saque", "Pix ou cartão", "Cobrança recorrente todo mês, sem você lembrar ninguém", "Automatize as cobranças da sua consultoria" |
| Pay (cartão do celular) | "Marco Antônio comprou Consultoria Mensal + R$ 189,00" (exemplo inventado) |
| Cartas 07 (Notificações) | "Pagamento confirmado: o aluno e você são avisados na hora" (confirmar se o Personal recebe aviso de pagamento) |
| Whats (seção inteira) | "Integração com WhatsApp", "Seu WhatsApp trabalhando no automático", "Parabéns no aniversário, cobrança de formulário, avisos de evolução e mensagens prontas saem sozinhos" |
| Kanban | "Chat e WhatsApp direto do card"; "Um funil para cada produto ou mentoria que você vende"; "Etapas do seu jeito"; "Ícones no card mostram o que já foi entregue: anamnese, fotos, dieta, treino e cardio" (confirmar se existe um quadro assim) |
| Perdas (calculadora) | "Com a YouFit a cobrança é recorrente e o lembrete sai sozinho"; botão "Quero parar de perder dinheiro" |
| Depoimentos (6) | Texto, nome e cargo de pessoas reais ligados a outra marca: "o lembrete vai sozinho e o dinheiro cai na conta", "110 alunos", "R$ 3 mil por mês", "subi a planilha com meus 80 alunos" (importar planilha), "suporte no WhatsApp", "segurei 4 alunos". Nenhum é autorizado nem do YouFit |
| Planos Básico | "Gestão de pagamentos e cobrança automática"; "Lembretes automáticos" |
| Planos PRO | "Cupons de desconto"; "Afiliados da consultoria"; "Integração com Google Agenda"; "Trackeamento de links"; "Ranking de engajamento de alunos"; "Feedbacks personalizados"; "Formulários personalizados" (confirmar cada um; o app tem anamnese/formulário de IA e avisos, não os demais) |
| Planos (os dois) | Limites "Até 25 alunos" e "Até 50 alunos" (o app não tem limite por plano de Personal hoje; confirmar) |
| Planos Básico | "Construtor de dietas" (o app tem foto da refeição com IA; confirmar construtor de dieta do Personal) |
| Final | "Coloque sua consultoria no automático" |

| Faq | "A única taxa a mais é a do YouFit Pay... taxa de processamento" (YouFit Pay não existe); "A nossa equipe faz a migração dos seus alunos para você"; "No plano Elite você cadastra colaboradores... painel de produtividade" (Elite saiu dos planos); "app com marca própria... App Store e Google Play" (o app é PWA, sem loja); "suporte por chat, e-mail e WhatsApp"; "Todos os dados com criptografia e os mais altos padrões"; "ninguém além de você tem acesso" |
| Faq (preço) | A resposta citava "a partir de R$ 67/mês" (preço antigo): troquei por "o valor do plano que você escolher", única mudança de texto fora da seção de planos |

## Confirmar (pode estar certo)
| Onde | Frase |
|---|---|
| Cartas 01-06, 08-09 | Dashboard do aluno, tela de treino, registro de séries, dieta com macros e substituições, vídeo de execução, comparativo de fotos, histórico (o app tem treino, séries, vídeo, fotos de evolução B249; dieta/substituição e "hidratação" confirmar) |
| Apps | "Uma YouFit no lugar de quatorze" / lista de 14 ferramentas (comparativo, sem número a provar) |
| Topo | "Atenda 100 alunos com a mesma facilidade que atende 10" (promessa de resultado) |
| Confiança | "Conformidade LGPD e backup em nuvem" (confirmar com o jurídico e o BACKEND) |

## Trocas já feitas (não são promessas)
Marca e links MetaFit saíram; checkout/login apontam para o app YouFit; CNPJ, e-mail e telefone antigos saíram; o WhatsApp vem de VITE_WHATSAPP_NUMBER (vazio = "em breve"); planos só Básico e PRO, SEM preço, com "Falar com a gente"; o Elite saiu (a ordem do Jeh era dois planos).

## M141 (20/12/2026, resposta do proprietário): selo "EM BREVE" e frases ajustadas
Conferido no código do Software (só leitura). Existe hoje: formulário/anamnese, treino com vídeo e registro de séries, fotos de evolução, avisos e push, convite de aluno e importação por planilha, controle de mensalidade e vencimento, cobrança por WhatsApp feita à mão, termos e política publicados. NÃO existe: cupom, Google Agenda, rastreio de links para o Personal, kanban, funil, WhatsApp automático, saldo/saque do YouFit Pay, construtor de dieta do Personal, equipe/colaboradores, app em loja, migração feita pela equipe. Afiliados existem só no painel do DEV, não para a consultoria do Personal. Selo é o componente `EmBreve` (`src/profissional/components/EmBreve.tsx`). Depoimentos seguem desligados.

| Onde | Antes | Depois |
|---|---|---|
| Pay (título) | "O dinheiro do aluno cai sozinho na sua conta" | "…vai cair sozinho…" + selo; texto no futuro |
| Pay (itens) | cobrança recorrente / saldo na hora | os dois com selo; "pagamentos manuais registrados" sem selo (existe) |
| Pay (aviso do celular) | "Pagamento recebido" | "Exemplo: pagamento recebido" |
| Pay e Kanban (links) | "Automatize as cobranças…" / "Organize seus alunos num quadro só" | "Ver os planos" |
| Whats | "trabalhando no automático" | "vai trabalhar no automático" + selo; texto no futuro |
| Kanban | título e 4 itens no presente | selo no título e em cada item; texto no futuro |
| Cartas | Tela de dieta, Substituições | selo no título; "hidratação", "pagamento confirmado", "manipulados", "peso" e dieta nas notificações/histórico tirados |
| Planos Básico | "Até 25 alunos"; "Construtor de dietas"; "Gestão de pagamentos e cobrança automática"; "Kanban" | "Gestão de alunos e mensalidades"; dietas, cobrança automática e Kanban com selo; "Controle de pagamentos e vencimentos" |
| Planos PRO | "Até 50 alunos"; feedbacks, ranking, cupons, afiliados, Google Agenda, trackeamento | limite tirado; os seis com selo; "Formulários personalizados" sem selo (existe) |
| Confiança | "SSL 256-bit / checkout"; "Conformidade LGPD e backup"; "Cobrança recorrente sem taxa oculta" | "Sem loja de aplicativos"; "Privacidade: termos de uso e política publicados"; "Controle de mensalidades" |
| Topo | "Cobrança automática…"; "Atenda 100 alunos com a mesma facilidade que atende 10" | sem cobrança automática; "Alunos, treinos e mensalidades organizados, no lugar de planilhas e PDFs soltos" |
| Perdas | "a cobrança é recorrente e o lembrete sai sozinho"; "Quero parar de perder dinheiro" | "vencimentos e atrasos num painel só; cobrança e lembrete automáticos estão chegando"; "Quero organizar meu financeiro" |
| FAQ | taxa do YouFit Pay; migração pela equipe; plano Elite; app com marca própria; suporte chat/e-mail/WhatsApp; "criptografia e mais altos padrões" | Pay "chegando"; migração com selo (hoje: planilha e convite); equipe "ainda não" com selo; app em loja com selo e "hoje é pelo navegador"; "fale com a gente"; privacidade = termos e política publicados |

Ainda para decidir: as imagens grandes do painel (Financeiro e Kanban) são telas de outra marca ("MetaFit") com recursos que o app não tem; estão na página como no original. Trocar por telas do YouFit ou tirar.

## M141b (21/12/2026): tela da outra marca saiu dos pixels
Busca em todas as imagens e vídeos da página do profissional. Tinham "MetaFit" nos pixels: Financeiro (desktop e celular) e Kanban (poster e vídeo, desktop e celular). Trocados, no mesmo lugar e tamanho, por telas desenhadas no visual do YouFit (SVG, dados fictícios, nota "Imagem ilustrativa com dados fictícios" dentro da imagem; barra do navegador agora diz "exemplo ilustrativo"): `public/imagens/app/financeiro-{desktop,celular}.svg` e `kanban-{desktop,celular}.svg`. O Kanban deixou de ser vídeo (o card 1 anda entre colunas em loop, respeita "reduzir movimento"). Os 4 arquivos webp e os 2 mp4 antigos foram apagados do repositório. Conferidos e sem a marca: telas "claro-*" do app, ícones de apps (Excel, WhatsApp, bancos), og-profissionais, vídeo do supino. A fumaça com raio neon (só na página do aluno e na Porta) lembra o raio do logo antigo: avaliar. As imagens "reserva" (fallback) têm nomes de pessoa e de um suplemento, sem MetaFit.
