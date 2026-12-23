# Prompt: Templates, conector e curso de automação de conteúdo com agentes de IA em PT-BR (TT-4)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construir um produto em PT-BR para criadores e pequenos negócios: templates de agentes de IA que montam o plano de conteúdo do mês e escrevem roteiros, legendas e imagens, mais um curso curto de uso. Os agentes rodam pelo kie.ai, e o cliente não precisa de conta em outra IA. É infoproduto mais software, e **é proibido prometer renda**. O formato viraliza em espanhol e inglês e é raro em português, mas isso é só atenção, sem prova de venda. A ideia tem nota 54,5 e confiança baixa.

**Pronto quando:**
- a amostra grátis gera 3 roteiros para o nicho em menos de 1 minuto;
- depois da compra, o agente entrega o plano de 30 dias, os posts e as imagens, tudo exportável;
- o curso está no ar, com progresso.

## 2. O que a pesquisa encontrou

- [O] No TikTok, o formato IA assistente ou agente (Claude, ChatGPT, Gemini, MCP) teve 132 virais, a maior taxa de salvamento entre os formatos grandes (36,8 por mil plays) e 52% de vídeos recentes.
- [O] Fatia do formato nos virais de cada grupo: ES 22%, MX 16%, EN 15% e **PT só 6%** (14 de 221).
- [O] @antonspain.ia (03/10/2026): 1,2M de plays e 79 mil salvamentos com Claude e Instagram "en piloto automático", pelo conector MCP Ootto, que é pago (preço não observado). Comentário: "y cuanto cuesta pues" (112♥).
- [O] @jose.gonzalez.ia (02/09/2026): 3,3M de plays e 121 mil salvamentos com "Las 7 IAs Que Más Uso En Mi Negocio".
- [O] A intenção forte nos comentários de automação foi de 9%, em 2 vídeos. A objeção nº 1 nos apps de IA é "é pago?": "Es pagando" (534♥) e "Não existe nada de graça seja honesto" (884♥).
- [O] Em PT, o que viraliza é "IA grátis" com anúncio; o BR tem mais selos de anúncio (49 de 221 virais).
- [H] Conteúdo "para guardar e fazer depois" vende tutorial, curso e template; vender ferramenta é mais difícil.
- [O] Âncoras de curso de IA na Biblioteca de Anúncios: R$ 19,90 no BR e US$ 50 na Argentina (Diego.nxt).
- [H] Riscos das notas: commodity, mudança de API e restrição do YouTube a conteúdo de IA (citada num comentário, não verificada). A ideia encosta no agregador de IA, já estudado com o veredito "não clonar".

## 3. Público, país e idioma de lançamento

- **Público:** criadores e pequenos negócios que postam em Reels, TikTok e Shorts sem equipe.
- **País:** Brasil, em PT-BR natural; Portugal depois.

## 4. Oferta e preço

- **Observado:** nenhum preço em PT. O conector Ootto é pago, sem preço visto.
- **Hipóteses [H]:**
  - kit com templates, curso e 30 dias de agente a R$ 97, pagamento único, com garantia de 7 dias;
  - depois, R$ 29,90/mês para seguir com o agente, com cancelamento em um clique;
  - variante de teste: o kit a R$ 47;
  - o preço aparece no vídeo, contra a objeção "é pago?".

## 5. Funil e telas

1. Vídeo curto com a tela do agente montando a semana, sem promessa de dinheiro.
2. Landing: o que entrega, preço, garantia e a amostra.
3. Amostra grátis: nicho, público e tom → 3 roteiros. O e-mail vira lead.
4. Paywall → Stripe Checkout com Pix e cartão (veja a parte comum abaixo).
5. App: perfil → plano de 30 dias → posts (roteiro, legenda, hashtags e imagem) → aprovar → exportar.
6. Curso: 8 aulas curtas em texto, com capturas de tela feitas no servidor temporário.

**No orgânico [H]:** o formato "comente X" que as notas viram, com a resposta fixada levando ao link.

## 6. Funcionalidades (P0, P1, P2)

**P0 (hoje):**
- 5 templates de agente: plano do mês, roteiro de vídeo curto, carrossel, legenda com hashtags e reaproveitamento de um conteúdo longo.
- Saída estruturada validada por zod e refação limitada.
- Revisor automático: bloqueia promessa de renda e de saúde e marca o que pede rótulo de IA.
- Imagens para carrossel e capa.
- Exportação: copiar, baixar imagens, CSV e calendário `.ics`.
- Curso com progresso.

**P1 (o conector):** publicação pelas APIs oficiais das redes, depois de confirmar as regras de cada uma e a revisão do app, o que não foi verificado nas notas. Aulas em vídeo gravadas pelo usuário.

**P2:** servidor MCP para quem usa Claude; PT-PT.

## 7. IA no kie.ai: etapas, custo por pedido e teto

Teto, módulo `ai/` e sub-tetos: veja a parte comum abaixo.

| Etapa | Modelo do kie.ai | Unidade | Créditos e US$ por unidade | Unidades por cliente/mês |
|---|---|---|---|---|
| Plano de 30 dias | Claude Sonnet 5.6 | ~3 mil tokens de entrada + 12 mil de saída | ~10 cr; US$ 0,0504 | 2 (1 + refação) |
| Post: roteiro, legenda e hashtags | Claude Haiku 5.5 | ~2 mil + 800 | ~0,12 cr; US$ 0,0006 | 30 |
| Revisão do post | Claude Haiku 5.5 | ~1,5 mil + 200 | ~0,05 cr; US$ 0,00025 | 30 |
| Imagem | Z-Image (ou nano-banana-2 Lite) | 1 imagem | 0,8 cr; US$ 0,004 (Lite: 4 cr; US$ 0,02) | 20 |

- **Preços:** Sonnet a US$ 0,80/4,00 por milhão. A saída do Haiku está a confirmar; calculei a 0,10/0,50, o preço oficial nas notas, como teto.
- **Fórmula:** 2 × 0,0504 + 30 × 0,0006 + 30 × 0,00025 + 20 × 0,004 = **US$ 0,21 por cliente-mês**; US$ 0,53 com o Lite.
- **Amostra grátis:** 1 mini-plano no Sonnet (~3 mil + 3 mil tokens, US$ 0,0144) + 3 roteiros no Haiku = **US$ 0,016**. Uma por e-mail e por IP por dia.
- **Nos US$ 40:** US$ 20 pagam ~1.230 amostras, e os outros US$ 20, ~96 clientes-mês com o Z-Image ou ~38 com o Lite.
- **Confirmar no kie.ai:** os ids, a saída do Haiku e os preços do Z-Image e do nano-banana-2 Lite.

## 8. Dados específicos

- `perfis` (nicho, público, tom, redes e frequência) e `templates` (prompt de sistema, passos em jsonb e versão).
- `planos_conteudo`, `posts` (roteiro, legenda, hashtags, imagens, status e `rotulo_ia`), `aulas` e `progresso`. Na tabela `compras` da parte comum, guarde o fim dos 30 dias.

## 9. Regras e riscos específicos

- **Renda:** nada de "ganhe X por mês", prints de faturamento ou "monetize em 30 dias", na landing, nos anúncios, no curso e nos textos gerados. Vale a política da Meta e a parte comum.
- **Rótulo de IA:** a Meta rotula conteúdo de IA, e o TikTok rejeita ou restringe anúncio de IA sem aviso. O app lembra o cliente de rotular.
- **Plataformas:** postar sozinho pode mudar de regra ou exigir revisão do app. Por isso o P0 só exporta.
- **Não virar agregador:** nada de chat livre com todos os modelos.

## 10. Teste de validação e critérios (experimentais)

- **Mídia [H]:** R$ 700 a 2.000 em 7 a 10 dias (R$ 100–200 por dia), a faixa da nota de marketing para teste digital de consumo com evento barato. No TikTok, o mínimo é US$ 50 por dia por campanha.
- **Evento de otimização:** amostra gerada.
- **Métricas:** custo por amostra; amostra → compra; reembolso em 7 dias; uso em D1 e D7; renovação no 2º mês.
- **Continuar [H]:** CAC por comprador até R$ 79 e reembolso até 10%. Os R$ 79 são a margem do kit: R$ 97 menos cartão, imposto de 6%, IA e reserva de 5% para reembolso.
- **Ajustar [H]:** amostra a até R$ 3, mas compra abaixo de 2% das amostras: teste R$ 47 ou outro gancho.
- **Abandonar [H]:** depois de 2 lotes de criativos, amostra acima de R$ 8 e compra abaixo de 1%.

## 11. Critérios de aceite

- [ ] A amostra gera 3 roteiros no nicho informado em menos de 1 minuto.
- [ ] A compra de teste, por Pix e por cartão, libera os 30 dias; webhook repetido não duplica.
- [ ] O plano e os posts saem validados por zod e editáveis.
- [ ] O revisor barra promessa de renda e de saúde, com teste unitário.
- [ ] A exportação em CSV, `.ics` e imagens funciona, e o curso marca o progresso.
- [ ] Os limites de uso e de amostra funcionam, e o gasto aparece em `/admin` → IA.
- [ ] O reembolso em 7 dias funciona por botão.

## 12. Fora do escopo

- Publicação automática nas redes no P0, vídeo gerado por IA e chat livre.
- Mentoria, comunidade e promessa de resultado.
