# Prompt: Histórias interativas e personagens com IA em PT-BR (LJ-1)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Esta ideia sobrepõe o companion de IA, que o projeto já estudou e achou lotado; no Brasil, Heyyyy, WHIF e Emochi já faturam. Por isso a missão é um **teste mínimo e barato**, com regra de parada, de um diferencial possível: uma "novela interativa por mensagens" em PT-BR, como PWA e só para adultos, em que o leitor conversa com personagens de IA e muda a trama. Não é namoro nem companhia.

**Pronto quando:**
- o funil roda no celular, em produção, do anúncio aos capítulos pagos, com Pix ou cartão;
- 6 histórias revisadas estão no ar;
- a moderação barra conteúdo sexual, violência explícita e autoagressão, e mostra ajuda em crise, com teste;
- Pixel, CAPI e /admin seguem a parte comum abaixo.

## 2. O que a pesquisa encontrou

Pesquisa de 22/12/2026; links em `fontes_e_evidencias.md`, seção 2.

- **Lá fora:** o Dulci, lançado em 18/09/2026, está no top 100 Android de 13 países (FR #17, DE #21, US #39) e fora do top 200 do BR [O].
- **No Brasil já faturam:** Heyyyy ("Stories that text back", #35 nos jogos Android), WHIF (#51) e Emochi (#57) [O]. O WHIF ("Seu Romance IA") já era #15 em Lifestyle no iOS em set/2026 [O].
- **Cobrança:** moedas (US$ 0,99 a 299,99) e assinatura [O]; os preços em reais não foram coletados.
- **Sinal vizinho:** microdramas no top grossing iOS do BR (DramaBox #18, ReelShort #27, BlinkDrama #39) [O]; microdrama e IA narrativa são as novidades de 2026 [H].
- **Contradição:** a nota de lojas viu "janela de idioma", com confiança média-alta, mas o relatório deu C = 2 e K = 2, porque o BR já tem quem fature [H].
- **Riscos [H]:** moderação de conteúdo adulto, regras das lojas, custo de LLM e estúdios asiáticos rápidos.

## 3. Público, país e idioma de lançamento

- Jovens adultos, só 18+ [H].
- Brasil, em PT-BR.

## 4. Oferta e preço

- **Observado:** moedas e assinatura nas lojas (seção 2).
- **Hipótese do teste [H]:**
  - `?p=a`: 600 mensagens por R$ 24,90.
  - `?p=b`: 200 mensagens por R$ 9,90.
  - `?p=c`: passe de 30 dias por R$ 29,90, com até 3.000 mensagens, sem renovação automática.
  - **Grátis:** o capítulo 1 de cada história, com até 30 mensagens.
  - Pix e cartão; garantia de 7 dias sobre o saldo não usado.

## 5. Funil e telas

**Começa como PWA.** O relatório marca a ideia como nativa, mas o teste dispensa a loja.

1. **Landing:** um trecho real de conversa, o preço e o aviso "personagens de IA".
2. **Checagem de idade** antes de qualquer conversa (seção 9).
3. **Escolha da história** (capa, gênero e sinopse) → **capítulo 1 grátis**.
4. **E-mail** ao fim do capítulo → **paywall** → checkout.
5. **Leitura:** chat com o personagem, escolhas de trama, "denunciar" em cada mensagem e saldo visível.
6. **Conta:** saldo, histórico, apagar conversas e excluir conta.

## 6. Funcionalidades (P0, P1, P2)

- **P0:** 6 histórias (mistério, suspense e novela, no Brasil), cada uma com sua "bíblia"; chat com memória; escolhas de trama; moderação; tela de crise; saldo; paywall; fila de denúncias.
- **P1:** uma história nova por semana; retratos consistentes (Ideogram Character); finais alternativos.
- **P2:** narração em voz; app nativo.

## 7. IA no kie.ai: etapas, custo por pedido e teto

Tokens [H] e preços de 23/12/2026 ("a partir de"); 1 crédito ≈ US$ 0,005. No Haiku, entrada a US$ 0,06 por milhão e saída ao preço oficial (US$ 0,50), como teto.

| Etapa | Modelo | Unidade | Créditos | US$ | Unidades por usuário |
|---|---|---|---|---|---|
| "Bíblia" da história (1.500 tokens de entrada e 4.000 de saída) | Sonnet 5.6 | história | 3,4 | 0,0172 | 0 (6, uma vez) |
| Capa e 3 retratos por história | nano-banana-2 | imagem | 8 | 0,04 | 0 (24, uma vez) |
| Resposta do personagem (3.000 de entrada e 150 de saída) | Haiku 5.5 | mensagem | 0,05 | 0,00026 | 30 no grátis; 600 por pacote |
| Moderação da entrada e da saída (2 × 400 de entrada) | Haiku 5.5 | mensagem | 0,01 | 0,00007 | idem |
| Resumo da memória, a cada 20 mensagens | Haiku 5.5 | resumo | 0,07 | 0,00033 | 1 a cada 20 |
| **Total por mensagem** | — | — | ~ 0,07 | ~ 0,00035 | — |

- **Custo por pagante** = mensagens × US$ 0,00035: **US$ 0,21** no pacote de 600 e US$ 1,05 no passe usado até o limite.
- **Grátis:** 30 mensagens = US$ 0,011 por conta. Limite: um capítulo por história, com e-mail verificado e uma conta por aparelho.
- **US$ 40:** US$ 20 de grátis pagam ~ 1.900 contas; os outros US$ 20, ~ 95 pacotes de 600. Dá para um teste pequeno, não para escalar.
- **Pré-gerado:** bíblias, capas e retratos (~ US$ 1,06). **Sob demanda:** resposta, moderação e resumo.
- **Confirmar:** o preço de saída do Haiku 5.5 no kie.ai e os tokens reais no `usage`.

## 8. Dados específicos

- As conversas podem conter dado sensível: guarde o resumo e as últimas 20 mensagens e apague o resto em 30 dias [H]. O usuário pode apagar tudo.
- Mensagem denunciada fica 30 dias na fila do admin; evento de crise registra só o fato.
- Conversa não entra em log, treino nem venda.

## 9. Regras e riscos específicos

- **Idade:** o ECA Digital pede verificação de idade sem autodeclaração [O]. Se ele alcança este app e que método serve, as notas não dizem: decida com o advogado antes de abrir o chat. Menor de 18 é bloqueado.
- **Moderação:** nada sexual, de violência explícita ou de autoagressão. Um classificador olha entrada e saída, e o personagem desvia a trama quando ele barra.
- **Crise:** sinal de autoagressão interrompe a história e abre a tela de ajuda, com o CVV (188; confirme no site oficial) e o convite a procurar alguém de confiança.
- **Transparência:** o app diz sempre que os personagens são IA, e nenhum deles é pessoa real ou famosa.
- **Meta:** namoro é categoria restrita, e anúncio rejeitado pode restringir a conta [O]: nada de "namorado(a) virtual" nem de "você se sente sozinho?" [H]. Anúncio com IA leva rótulo [O].
- **Lojas:** as regras da Apple e do Google para chat com IA e 18+ não foram lidas (não verificado); leia antes de ir para o nativo.
- **Mercado:** a hipótese de partida é que não há espaço (C = 2) [H]. Construa pouco.

## 10. Teste de validação e critérios (experimentais)

- **Teste:** 7 a 10 dias no BR, com R$ 700 a 1.000 de mídia e 3 histórias nos anúncios, otimizando para capítulo grátis concluído [H].
- **Métricas:** custo por capítulo concluído; capítulo → compra; recompra em 14 dias; bloqueios da moderação.
- **Referência [H]:** o pacote de R$ 24,90 deixa ~ R$ 18 de margem (taxas, 6% de imposto, R$ 1,50 de infra e suporte, IA e 5% de reembolso).
- **Continuar [H]:** CAC por comprador ≤ R$ 36 (duas margens), recompra ≥ 30% em 14 dias e reembolso ≤ 5%.
- **Abandonar [H]:** depois de 2 lotes, capítulo concluído > R$ 6 e capítulo → compra < 1%. Sem meio-termo: se não passar, pare.

## 11. Critérios de aceite

- [ ] Ninguém conversa sem passar pela checagem de idade.
- [ ] Os testes de moderação (sexual, violência, autoagressão e menor) bloqueiam todos os casos.
- [ ] O sinal de crise abre a ajuda e trava a história.
- [ ] O saldo não fica negativo, e cada mensagem grava o custo.
- [ ] As conversas somem em 30 dias, e "apagar tudo" funciona.
- [ ] A tela de leitura diz que o personagem é IA.
- [ ] O funil roda no celular, com Pix de teste.

## 12. Fora do escopo

- Romance com a IA, "companhia" e qualquer conteúdo adulto.
- Voz, imagem gerada na conversa e personagem de pessoa real.
- App nativo e renovação automática.
- Escalar antes de o teste passar.
