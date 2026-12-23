# Prompt: Party game de palavras em PT-BR: impostor e charadas com temas locais (LJ-6)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construir um PWA de festa em PT-BR, passa-e-joga num celular só e offline, com dois modos: Impostor e Charadas. Os pacotes de palavras com temas brasileiros saem do LLM uma única vez e passam por revisão humana. É grátis com 2 pacotes, e um passe pago libera o resto.

**Aviso honesto:** a concorrência é (d), e o líder, o Imposter Game — Fakeit, já tem PT. Construa só o teste mínimo, em até 2 semanas [H].

**Pronto quando:**
- o app instala no iPhone e no Android e, em modo avião, joga 3 rodadas de cada modo;
- o passe pago por Pix ou cartão libera na hora e se restaura em outro aparelho pelo e-mail.

## 2. O que a pesquisa encontrou

- **Imposter Game — Fakeit** (lançado em 12/08/2025): top grossing de jogos no iOS na AR (#23), CO (#46), MX (#63), CL (#78) e BR (#100), e em nenhum país fora da América Latina [O]. Já tem PT [O].
- **Charades Guessly:** AR #38 e BR #89 [O].
- **Indies:** mais de 7 apps de impostor no Google Play ES, com notas de 4,5 a 4,8 [O].
- **Monetização observada:** pacotes vendidos dentro do app [O]; preços não observados.
- **Party:** 920 mi de downloads em 2026 (+17%) [E3], com taxonomia não verificada; pode incluir apps online como o WePlay.
- **Pagam pouco:** 0,62% dos usuários Android pagam em jogos no BR em 30 dias (MX, 0,47%) [E3]. D1/D7 de hypercasual Android no BR: 22,6%/3,8% [E3].
- **Ranking não é receita:** é a foto de um dia, na semana do Natal [O].
- **Histórico:** a rodada 1 descartou a ideia (C1-32) como commodity; nota 54,1, espaço frente à concorrência de 1 em 10, confiança baixa.

## 3. Público, país e idioma de lançamento

- **Quem joga:** amigos de 16 a 30 anos [O, nota]. Anúncios só para 18+, e a compra pede "sou maior de 18" [H].
- **País e idioma:** Brasil, PT-BR, BRL com Pix e cartão (veja a parte comum abaixo).

## 4. Oferta e preço

**Observado:** pacotes vendidos dentro do app; preços dos líderes não verificados (confira na App Store antes de fixar os seus).

**Hipótese [H]:**
- **Grátis:** 2 pacotes de ~150 palavras.
- **Passe completo vitalício:** R$ 9,90 (variante de R$ 14,90), com ~10 pacotes e os novos do ano.
- **Diferenciais a testar:**
  - temas brasileiros de verdade: comida de rua, gírias por região, futebol de várzea, festa junina, praia, escola e trabalho;
  - abre pelo link, sem cadastro, e joga offline;
  - passe sem assinatura;
  - "pacote da turma" (P2): o grupo escreve 10 piadas internas e o LLM completa.

## 5. Funil e telas

1. **Início (offline):** Impostor, Charadas, Pacotes e Como jogar.
2. **Impostor, preparação:** 3 a 12 jogadores (nomes só no aparelho), 1 a 3 impostores, pacotes, tempo de discussão (1 a 5 min) e dica opcional para o impostor (a categoria).
3. **Revelação:** "Passe para a Ana" → segure para ver → a palavra, ou "Você é o impostor" com a categoria → solte e passe. A ordem de fala é sorteada.
4. **Discussão:** cronômetro; cada um diz uma palavra por vez.
5. **Votação:** toque no suspeito e revele. O impostor pego tenta adivinhar a palavra para virar o jogo. Placar local por rodada.
6. **Charadas:** 2 times, 60 s por vez, celular na testa ou na mão, botões grandes "Acertou" e "Passar"; no fim, as palavras e os pontos, e o outro time joga. No P1, inclinar o celular (DeviceOrientation; no iOS, pede permissão).
7. **Pacotes:** amostra de 10 palavras por pacote fechado e "Liberar tudo" pelo Stripe Checkout, o único passo com internet. A licença fica no aparelho e volta por link mágico.
8. **Instalação:** instruções para iPhone ("Adicionar à Tela de Início") e Android.
9. **Offline:** o service worker guarda o app e os pacotes liberados; a partida não usa rede.

**Multijogador:** um aparelho, sem tempo real. Vários celulares numa sala ficam para o P2, com Supabase Realtime.

## 6. Funcionalidades (P0, P1, P2)

- **P0:** toda a seção 5, com 2 pacotes grátis e 8 pagos, revisados.
- **P1:** gesto de inclinar; pacote avulso; modo TV, com cronômetro e placar no telão.
- **P2:** pacote da turma; vários celulares; espanhol.

## 7. IA no kie.ai: etapas, custo por pedido e teto

| Etapa | Modelo | Unidade | Créditos e US$ | Unidades por pedido |
|---|---|---|---|---|
| Gerar pacote (uma vez) | Claude Sonnet 5.6 | chamada (~2 mil tokens de entrada, ~3 mil de saída) | ~2,7 cr = US$ 0,014 | 0 (12 no desenvolvimento) |
| Revisar pacote (uma vez) | Claude Haiku 5.5 | chamada (~4 mil de entrada, ~1 mil de saída) | ~0,2 cr ≈ US$ 0,001 (saída a confirmar) | 0 (12) |
| Capa do pacote (uma vez) | nano-banana-2 | imagem | 8 cr = US$ 0,04 | 0 (12) |
| Pacote da turma (P2) | Claude Sonnet 5.6 | chamada (~1 mil de entrada, ~2 mil de saída) | ~1,8 cr = US$ 0,009 | 1 por compra do extra |

- **Custo único, no desenvolvimento:** 12 × (0,014 + 0,001 + 0,04) = US$ 0,66. Com 3 rodadas de refação, ~US$ 2, dentro dos US$ 10.
- **Por pedido:** US$ 0 de IA no P0. Amortizado, US$ 2 ÷ 100 pedidos = US$ 0,02.
- **Prévia grátis:** pacotes grátis e amostras já prontos: US$ 0, sem limite de IA.
- **Nos US$ 40:** o P0 não gasta nada. No P2, o pacote da turma caberia ~4.400 vezes (40 ÷ 0,009), com 1 por compra e até 3 refações.
- **A confirmar:** ids dos modelos; saída em JSON por tool, validada com zod; preço de saída do Haiku.

## 8. Dados específicos

- **Tabelas:**
  - `pacotes`: slug, título, tema e status;
  - `palavras`: pacote, texto, categoria, dificuldade, modo, status, motivo e revisor;
  - `licencas` (e-mail, compra, aparelhos) e `compras`.
- **Nomes dos jogadores e placares:** só no aparelho (localStorage), nunca no servidor.
- **Eventos anônimos** (partida iniciada e concluída, modo, pacote) sobem quando houver rede, sem nomes.

## 9. Regras e riscos específicos

- **Palavras:** sem nomes de pessoas reais nem marcas; títulos de novela e nomes de clubes só com parecer do advogado (não verificado). Sem palavrão, ofensa ou conteúdo sexual: há jogadores de 16 e 17 anos.
- **Revisão humana:** só palavra aprovada entra no build.
- **Cópia fácil:** o fosso é o acervo revisado e o ritmo de pacotes novos, não o código [H].
- **Concorrentes:** não copie nome, ícone, textos nem pacotes do Fakeit ou do Guessly.

## 10. Teste de validação e critérios (experimentais)

- **Viabilidade para um time enxuto:** jogo grátis com instalação paga não fecha (na nota de jogos, o LTV fica abaixo do CPI, e só 0,62% pagam no BR), e o app de festa genérico é (d). Portanto: nada de mídia paga por instalação, distribuição orgânica e o passe vendido como produto. Construir leva de 1 a 3 semanas [H, nota], e o valor esperado é baixo: é laboratório, não aposta principal.
- **Teste [H]:** 14 dias e 10 vídeos orgânicos de uma rodada real, no padrão da nota de TikTok (legenda sem o nome e resposta fixada com o link), mais até R$ 300 de impulsionamento para "partida iniciada".
- **Continuar [H]:** ≥ 1.000 aparelhos com partida concluída, ≥ 2% deles comprando o passe (3 vezes os 0,62% do benchmark) e D7 ≥ 4%.
- **Ajustar [H]:** retenção boa, mas compra < 1%: testar o pacote avulso a R$ 4,90 e o pacote da turma.
- **Abandonar [H]:** menos de 300 aparelhos depois de 10 vídeos, ou compra abaixo de 0,6%.

## 11. Critérios de aceite

- [ ] Instala como PWA no iPhone e no Android e joga em modo avião.
- [ ] Os dois modos completam rodadas de 3 a 12 jogadores sem erro.
- [ ] A palavra só aparece enquanto o dedo segura a tela.
- [ ] Só palavras aprovadas entram nos pacotes, e um teste barra a lista de termos proibidos.
- [ ] Pix e cartão de teste liberam o passe na hora; o link mágico o restaura em outro aparelho.
- [ ] Nenhum nome de jogador chega ao servidor, conferido no banco e nos logs.
- [ ] O /admin mostra partidas, aparelhos, D1, D7 e conversão em compra.

## 12. Fora do escopo

Mídia paga para instalação; anúncios no jogo; app nativo nas lojas; chat ou conta de jogador; IA gerando palavras durante a partida; nomes de pessoas reais.
