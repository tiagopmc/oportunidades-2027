# Prompt: Calorias por foto com pratos e porções brasileiros (LJ-2)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construir um PWA em PT-BR em que o adulto fotografa o prato e recebe a estimativa de calorias e macros, com pratos e porções brasileiros (prato feito, arroz com feijão, porção de casa).

A cadeia é: foto → modelo multimodal pelo kie.ai, que identifica os itens e a porção em medida caseira → base brasileira de alimentos, que faz a conta. **O número sai da base, nunca do modelo**, e o usuário corrige a porção. É um diário alimentar, não um tratamento.

**Pronto quando:** anúncio → landing → 3 fotos grátis → paywall → pagamento → diário funciona no celular, em produção, com a base revisada e o `/admin` mostrando funil, custo por foto e quadro de decisão.

## 2. O que a pesquisa encontrou

Contexto (só leitura, se a sessão tiver acesso aos arquivos da pesquisa): `reports/Oportunidades de negócios digitais 2027.md`, seções 4.6 e 5.3, e `research_notes/.../lojas_apps_rankings.md`, SEMENTES, linha 2.

- [O] Contadores de calorias no top grossing iOS em 22/12/2026: Yazio (DE #17), Fitatu (PL #33), Fitia (CL #32 e AR #57), BitePal (CL #40) e MyFitnessPal (US #44). **Nenhum no top grossing do Brasil.**
- [B] Health & Fitness: anual mediano de US$ 39,94; 37,7% dos testes viram pagamento (RevenueCat).
- [H] O ranking é de um dia (semana do Natal) e de **uma única fonte**, sem Biblioteca de Anúncios. MyFitnessPal e Yazio podem ter PT (não verificado), e a Fitia pode entrar no BR.
- [H] Principal razão de fracasso: a ausência no ranking ser falta de disposição a pagar, e não espaço livre. Indiretos: ChatGPT e Gemini lendo a foto.
- Nota 64,1, **confiança média-baixa**.

## 3. Público, país e idioma de lançamento

Adultos em dieta ou na academia, **só maiores de 18**. Brasil em PT-BR; Portugal e México depois. Sazonalidade [H]: janeiro e o pré-verão.

## 4. Oferta e preço

- **Observado:** nenhum preço brasileiro; só a mediana global.
- **Hipótese [H]:** anual a R$ 99,90 (variantes de R$ 69,90 e R$ 149,90), paywall rígido depois de 3 fotos grátis, garantia de 7 dias, pagamento único de 12 meses, sem renovação automática no teste.
- **Contas do relatório [hipótese], com loja a 15%:** margem de R$ 67,46 e LTV de R$ 89,95; CAC por pagante de R$ 73,83 com paywall rígido e de R$ 395 com freemium. **Só empata com paywall rígido.** Na web a margem é maior (não calculada).

## 5. Funil e telas

**PWA com câmera para o teste;** nativo depois. No iOS, o push exige o PWA instalado.

1. **Landing:** a demonstração é o produto (prato feito → "1.140 kcal").
2. **Grátis:** e-mail com "sou maior de 18" → até 3 fotos.
3. **Resultado:** itens com medida caseira e gramas, kcal e macros, total, selo "estimativa: confira a porção" e edição a um toque.
4. **Paywall** depois da 3ª foto, com "não substitui nutricionista".
5. **App:** câmera, diário, histórico, busca manual e conta.

## 6. Funcionalidades (P0, P1, P2)

- **P0:**
  - foto reduzida no aparelho para ≤ 1.024 px [H];
  - saída estruturada do kie.ai (item, medida, quantidade, confiança);
  - ligação à base com sinônimos regionais; sem par, busca manual;
  - conta determinística: kcal = Σ gramas × kcal por 100 g;
  - edição, diário, limites e base editável no `/admin`.
- **P1:** segunda opinião do Sonnet nas fotos de baixa confiança; favoritos; push.
- **P2:** nativo, Portugal, México, nutricionista, código de barras.
- **Base inicial [H]:** 300 pratos e itens, com gramas por medida caseira. A **Tabela TACO** é pública; confirme a licença. A fonte das medidas caseiras não foi verificada: use uma com licença clara e revisão de nutricionista.

## 7. IA no kie.ai: etapas, custo por pedido e teto

Preços de 23/12/2026, "a partir de"; 1 crédito ≈ US$ 0,005. Haiku 5.5: entrada a partir de US$ 0,06, saída não publicada; uso US$ 0,10/0,50 por milhão [H, conservador]. Sonnet 5.6: US$ 0,80/4,00. Gemini Flash: a partir de US$ 0,225 e aceita imagem (a confirmar). Por foto [H]: ~3 mil tokens de entrada (metade da imagem) e ~300 de saída.

| Etapa | Modelo | Unidade | Créditos e US$ por unidade | Unidades por usuário |
|---|---|---|---|---|
| Ler a foto | Haiku 5.5 com imagem, ou Gemini Flash | foto | ~0,09 cr · US$ 0,00045 | 3 grátis; até 6 por dia [H] |
| Segunda opinião (P1) | Sonnet 5.6 | foto | ~0,72 cr · US$ 0,0036 | ≤ 10% das fotos [H] |
| Teste de acurácia em dev | os candidatos | foto | como acima | 50 por modelo, uma vez |

- **Escolha do modelo:** 50 fotos de pratos com peso conhecido [H]; vence o mais barato que acertar.
- **Por pagante por ano:** `fotos_dia × 365 × (3.000 × 0,10 + 300 × 0,50) ÷ 1.000.000`. Com 3 fotos por dia, **US$ 0,49 (~99 créditos)**, perto dos R$ 2,16 do relatório; no limite de 6, US$ 0,99.
- **Grátis:** 3 fotos por e-mail = US$ 0,00135 por lead, com limite por IP e por dia.
- **Nos US$ 40 cabem** ~80 pagantes-ano (3 fotos por dia) ou ~40 no limite. No teste, 2.000 leads custam US$ 2,70, e 10 mil, US$ 13,50.
- **Pré-gerado:** base, sinônimos e medidas. **Por usuário:** cada foto.
- **Confirmar:** se o endpoint de Claude aceita imagem; id e preço do Gemini Flash com imagem.

## 8. Dados específicos

- `alimentos` (nome, sinônimos, kcal_100g, macros, fonte, licença), `medidas` (alimento, medida, gramas, fonte), `pratos` e `refeicoes` (itens com gramas e edição, kcal_total, modelo, confiança).
- **Fotos:** apagadas em até 24 h depois da análise [H]. Peça para fotografar só o prato, sem pessoas.
- **Diário alimentar:** trate como dado sensível de saúde, por cautela [H]; confirme com o advogado.
- Eventos: `foto_analisada`, `porcao_editada` (erro percebido), `paywall_visto`, D1 e D7.

## 9. Regras e riscos específicos

- **A política de saúde e bem-estar da Meta é o maior risco do teste.** A versão de 22/07/2026 libera emagrecimento só para 18+ e proíbe antes e depois lado a lado, resultado com prazo e promessa de cura; a Meta também pode tirar a otimização para compra.
- **Nenhuma promessa de saúde ou emagrecimento:** nada de quilos, prazos ou corpo. O app registra o que foi comido e não sugere meta de calorias.
- **"Não substitui nutricionista"** na landing, no resultado e nos termos.
- Transtorno alimentar: nada de "comeu demais", ranking ou punição.

## 10. Teste de validação e critérios (experimentais)

O relatório deixou a LJ-2 como reserva por causa da política da Meta. Comece com um **pré-teste de política** [H]: 2 a 3 dias de verba baixa, registrando reprovações e se os eventos de compra seguem disponíveis.

- **Verba [H]:** R$ 1.000 a 2.000 em 14 dias, otimizando para "1ª foto analisada".
- **Ganchos [H]:** "Tirei foto do meu prato feito e o app me disse 1.140 kcal"; "Seu app de dieta não conhece coxinha. Esse conhece".
- **Continuar [H]:** CAC por pré-venda ≤ R$ 90 (LTV base de R$ 89,95) e reembolso ≤ 5%.
- **Ajustar [H]:** CAC entre R$ 90 e R$ 150, ou eventos de compra restritos: testar R$ 69,90 e outro gancho.
- **Abandonar [H]:** depois de 2 lotes, CAC acima de R$ 150 ou reprovação repetida pela política.

## 11. Critérios de aceite

- [ ] Da foto ao total em até ~5 s [H] no 4G.
- [ ] Um teste unitário prova que a caloria vem da base, nunca do texto do modelo.
- [ ] A edição de porção recalcula na hora e fica registrada.
- [ ] O limite de fotos grátis e o teto de IA funcionam, com mensagem amigável.
- [ ] As fotos somem do storage em até 24 h, conferido por teste.
- [ ] Cada alimento tem fonte e licença registradas.
- [ ] Nenhum texto promete emagrecimento ou prazo, e o aviso "não substitui nutricionista" aparece.
- [ ] O `/admin` mostra o custo médio por foto, o modelo e o quadro de decisão.

## 12. Fora do escopo

Metas de peso, plano alimentar e conselho de saúde; nutricionista humano; código de barras, relógio e balança; nativo, Portugal e México; menores de 18.
