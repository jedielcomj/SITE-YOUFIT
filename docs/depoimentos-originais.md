# Depoimentos que voltaram só como foto (M136)

O bloco está desligado (`SHOW_TESTIMONIALS` em `src/config.ts`). As seis fotos são do proprietário; o nome, o cargo e o texto
abaixo vieram do site antigo (feito para outra marca) e NÃO podem ir ao ar como estão: falam de funções e de resultados
(cobrança automática, quadro de alunos, importar planilha, relatório de atrasos) que o app do YouFit não tem do mesmo jeito.
Cada pessoa precisa de depoimento próprio, real e autorizado.

| Foto (public/imagens) | Nome | Cargo | O que o texto dizia |
|---|---|---|---|
| cmsog8cedes5m1ru-depoimento-edu-silveira-rosto | Edu Silveira | Personal trainer online | Mandava PDF pelo WhatsApp e planilha; esquecia de cobrar; hoje tem 110 alunos e atende todos sozinho. |
| d65b5oha60aop3vw-depoimento-flavio-ffc | Flávio | Coach · FFC Coaching | Odiava cobrar aluno; o lembrete vai sozinho e o dinheiro cai na conta. |
| 6nhmsw83u6dr4agm-depoimento-diego-camaglio | Diego Camaglio | Bodybuilding coach | Em preparação ajusta dieta e treino toda semana no app, sem PDF novo para cada atleta. |
| 1a3re0cs15uorxyu-depoimento-jhow-cabral-corpo | Jhow Cabral | Coach e Bodybuilder PRO | Gosta do quadro dos alunos: vê quem está sumindo e segurou 4 alunos no mês. |
| 6cuq2frzhncnbbyt-depoimento-rafael-moura-corpo | Rafael Moura | Nutricionista esportivo | Subiu a planilha de 80 alunos e no mesmo dia estava tudo lá; suporte rápido no WhatsApp. |
| rqj4z201m6vivzui-depoimento-fernanda-alves | Fernanda Alves | Personal online · 120 alunos | O relatório mostrou cerca de R$ 3 mil por mês de aluno atrasado. |

Para ligar: preencher `nome`, `cargo` e `texto` de cada item em `src/components/Depoimentos.tsx` e mudar a chave.
