# Prompt: App cristão em PT-BR com IA: oração guiada e estudo bíblico conversacional (LJ-8)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construir um PWA em PT-BR para cristãos praticantes, com **oração guiada** diária (texto e áudio), **estudo bíblico conversacional** que cita passagens do banco (nunca da memória do modelo) e **plano de leitura** com lembrete. O conteúdo é respeitoso, sem viés de denominação, e passa por revisão humana.

**Sobreposição:** este nicho sobrepõe um estudo anterior de app de fé do projeto. A nota de apps cita o app cristão de bloqueio + oração entre as lacunas do Startup Spells, e o relatório marca a LJ-8 como sobreposição, não como novidade. Antes de codar, peça ao usuário para confirmar que o estudo conversacional é diferente o bastante.

**Pronto quando:** anúncio → landing → oração e 3 perguntas grátis → e-mail → paywall → pagamento → app com oração, estudo, plano e push funciona no celular, em produção, com a biblioteca revisada e a licença do texto bíblico registrada.

## 2. O que a pesquisa encontrou

Contexto (só leitura, se a sessão tiver acesso aos arquivos da pesquisa): `reports/Oportunidades de negócios digitais 2027.md`, seções 2, 3 e 8.5; `research_notes/.../lojas_apps_rankings.md`, SEMENTES, linha 8; `apps_mobile.md`, seções 1 e 2.

- [O] **Bible Chat** estava no top grossing Android da Colômbia (#66), da Argentina (#69), do México (#74) e do Chile (#80) em 22/12/2026, **fora do top 100 do Brasil**. Preço e idiomas não verificados.
- [O] **Hallow:** o BR é a sua 2ª loja (41,3 mil avaliações). Tem PT e ES e cobra R$ 249,90/ano; no feed BR, 8 de 50 avaliações reclamam de preço ou cobrança.
- [O] **Bíblia Offline** é o #31 do top free do BR.
- [H] Riscos: o Hallow já tem PT, e há apps de Bíblia grátis.
- Concorrência (c) no BR; sem Biblioteca de Anúncios. Nota 60,6, **confiança média-baixa**.

## 3. Público, país e idioma de lançamento

Cristãos adultos que querem rotina de oração e entender a Bíblia [H]. Brasil em PT-BR; Portugal depois; espanhol só se o BR passar (a evidência do Bible Chat é hispânica).

## 4. Oferta e preço

- **Observado:** Hallow a R$ 249,90/ano.
- **Hipótese [H]:** anual a R$ 99,90 (`?p=a`) e a R$ 149,90 (`?p=b`), garantia de 7 dias, pagamento único de 12 meses, sem renovação automática no teste. Sem doação nem dízimo.
- **Contas:** o relatório não fez conta para a LJ-8. Como referência [H], os apps a R$ 99,90/ano têm LTV de R$ 84,69 a 89,95.

## 5. Funil e telas

**PWA primeiro;** nativo só se o teste passar. No iOS, o push exige o PWA instalado.

1. **Landing:** a promessa é a rotina ("Ore e estude a Bíblia todo dia, conversando, em português") [H]. Nunca "Você é cristão?".
2. **Quiz curto:** o que busca, horário, tradição (opcional, só para cânone e tradução) e minutos por dia.
3. **Grátis:** 1 oração em áudio e 3 perguntas ao estudo.
4. **E-mail** com "sou maior de 18" → paywall → checkout.
5. **App:** oração e leitura do dia; estudo com citações que abrem o texto do banco; plano de leitura; "minha oração" a partir da intenção, lida pela voz do aparelho; conta.

## 6. Funcionalidades (P0, P1, P2)

- **P0:**
  - funil acima;
  - texto bíblico no banco (tradução licenciada ou de domínio público), com busca em texto no Postgres;
  - **índice de 200 temas [H]** ligados a passagens e **60 orações e devocionais [H]**, 30 com áudio, todos revisados;
  - estudo que recupera as passagens no banco e manda só elas à IA; o versículo exibido sai do banco;
  - limites diários e push.
- **P1:** planos temáticos, áudio das 60 orações, favoritos.
- **P2:** nativo, PT-PT, espanhol, grupos [H].

## 7. IA no kie.ai: etapas, custo por pedido e teto

Preços de 23/12/2026, "a partir de"; 1 crédito ≈ US$ 0,005. Sonnet 5.6 a US$ 0,80/4,00 por milhão; Haiku 5.5 com entrada a partir de US$ 0,06, e na conta uso US$ 0,10/0,50 [H, conservador]; ElevenLabs TTS a US$ 0,028 por 1.000 caracteres.

| Etapa | Modelo | Unidade | Créditos e US$ por unidade | Unidades por usuário |
|---|---|---|---|---|
| Índice de temas | Sonnet 5.6 | tema (~1 mil entrada, ~600 saída) | ~0,64 cr · US$ 0,0032 | 0 (200, uma vez) |
| Oração ou devocional + revisão | Sonnet 5.6 | item | ~1,3 cr · US$ 0,0066 | 0 (60, uma vez) |
| Áudio das orações | ElevenLabs TTS | oração de ~1.500 caracteres | ~8,4 cr · US$ 0,042 | 0 (30, uma vez) |
| Pergunta no estudo | Haiku 5.5 | mensagem (~2,5 mil com passagens / ~300) | ~0,08 cr · US$ 0,0004 | 3 grátis; até 6 por dia |
| Oração da intenção | Haiku 5.5 | texto (~800 / ~250) | ~0,04 cr · US$ 0,000205 | 1 por dia |

- **Pré-geração (sub-teto de dev):** com +30% de refações, **≈ US$ 3 (~600 créditos)**.
- **Por pagante por ano:** `365 × (perguntas_dia × 0,0004 + orações_dia × 0,000205)` = **US$ 0,95 (~190 créditos)** no limite; US$ 0,47 com 3 perguntas e 0,5 oração por dia [H].
- **Grátis:** 3 perguntas + 1 oração = US$ 0,0014 por lead, com limite por IP e por dia.
- **Nos US$ 40 cabem** ~42 pagantes-ano no limite ou ~85 com uso típico. No teste, 2.000 leads custam US$ 2,80.
- **Sem TTS por usuário:** narrar a oração da intenção custaria ~US$ 9 por pessoa por ano. Use a voz do aparelho.
- **Pré-gerado:** índice, biblioteca e áudio. **Por usuário:** perguntas e oração da intenção.
- **Confirmar:** ids e preços; se há embeddings (não verificado). Sem eles, fique na busca em texto e no índice de temas.

## 8. Dados específicos

- `biblia` (tradução, livro, capítulo, versículo, texto, licença), `temas`, `oracoes` (texto, áudio, status, revisão) e `planos_leitura`.
- `conversas` por 30 dias [H], fora dos logs e apagáveis; intenções de oração não são guardadas [H].
- **Dado sensível:** a LGPD trata convicção religiosa como dado sensível (art. 5º, II; confirme com o advogado). Peça consentimento para guardar a tradição e nunca a mande ao Pixel ou à CAPI.
- Eventos: `oracao_ouvida`, `pergunta_estudo`, `leitura_feita`, `push_aceito`, D1 e D7.

## 9. Regras e riscos específicos

- **Sem viés de denominação:** onde as tradições divergem (cânone, santos, sacramentos), apresente as leituras com respeito, sem escolher lado, e sugira conversar com a liderança da própria igreja.
- **Revisão humana** de índice, orações e devocionais por alguém com formação teológica, idealmente de mais de uma tradição [H].
- **Nada de inventar versículo**; sem passagem no banco, diga que não achou.
- Nada de prometer cura, prosperidade ou milagre. Crise ou risco: mensagem fixa indicando ajuda profissional ou emergência local.
- **Anúncios:** a política de atributos pessoais da Meta proíbe sugerir a religião de quem lê e dá "Are you Christian?" como exemplo. Não escreva "Você é cristão?" nem segmente por religião (o Pinterest proíbe segmentar por crença, segundo a nota de tendências; na Meta, confira o que ainda existe).
- **Texto bíblico:** traduções modernas em português costumam ter dono; use domínio público ou licença (não verificado nas notas).

## 10. Teste de validação e critérios (experimentais)

O relatório não traz plano para a LJ-8. Tudo aqui é [H].

- **Verba:** R$ 1.000 a 2.000 em 10 a 14 dias, público amplo, otimizando para "oração grátis ouvida".
- **Criativos (com o usuário):** a oração guiada tocando; uma pergunta real com a citação abrindo; rotina matinal.
- **Continuar:** CAC por pagante ≤ R$ 85 e reembolso ≤ 5%.
- **Ajustar:** oração grátis a ≤ R$ 3, mas paywall → compra abaixo de 2%: testar R$ 149,90 com mais áudio ou só o estudo.
- **Abandonar:** depois de 2 lotes, oração grátis acima de R$ 8 e paywall → compra abaixo de 1%, ou reprovação pela política.

## 11. Critérios de aceite

- [ ] Funil completo no celular, sem "Você é cristão?" nem segmentação por religião.
- [ ] Toda citação abre o texto do banco; um teste prova que o modelo não escreve versículo.
- [ ] A licença da tradução está registrada no README e no banco.
- [ ] Índice, orações e devocionais só aparecem aprovados no `/admin`.
- [ ] Limites diários e teto de IA funcionam, com mensagem amigável.
- [ ] Tradição e intenções não vão ao Pixel, à CAPI nem aos logs.
- [ ] O push chega no Android e no iPhone com o PWA instalado.

## 12. Fora do escopo

Versão infantil (semente TT-1); bloqueio de apps, doações e cultos; comunidade e chat entre usuários; espanhol, Portugal e nativo; conteúdo de uma denominação só.
