# Prompt: App bíblico infantil em PT/ES, vendido aos pais (TT-1)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construa e ponha no ar, como PWA, um app que os pais compram para um momento diário com o filho: uma história bíblica narrada e ilustrada, uma oração curta para repetir juntos e um jogo rápido. O app é para a criança, mas venda, conta e celular são do adulto; não existe conta de criança, como pede o ECA Digital. Lança em PT-BR, e o espanhol vem no P1. Objetivo: teste pago de 10 a 14 dias na Meta, no Brasil.

**Pronto quando:**
- o funil roda no celular, em produção, do anúncio ao app, com Pix ou cartão;
- 30 histórias estão no ar, **aprovadas por um revisor humano** no /admin;
- nada da criança além da faixa de idade chega ao servidor;
- Pixel, CAPI e /admin seguem a parte comum abaixo.

## 2. O que a pesquisa encontrou

Pesquisa de 22/12/2026; links em `fontes_e_evidencias.md`, seção 2.

- **A evidência é intenção de compra nos comentários do TikTok, num app de outra religião:**
  - Little Ayah (Alcorão infantil): 53% de intenção forte nos 40 comentários de topo, com "App name" (47♥) e "App name plz??" (16♥) [O];
  - o desenvolvedor responde com o link (68♥), e há quem reclame do preço: "I deleted this app because this is paid 😭" (8♥) [O];
  - nissali.app (fé muçulmana, FR): 30% de intenção de baixar; houve quem travasse no telefone obrigatório (47♥) [O].
- **Sobrepõe o app de fé, já estudado:** o Hallow tem PT e ES, 41,3 mil avaliações no BR, R$ 249,90/ano e queixas de preço ou cobrança [O]. Há apps de Bíblia grátis, como a Bíblia Offline, #31 no top free do BR [O].
- **Não pesquisado:** concorrentes de Bíblia infantil em PT e ES e o preço de apps pagos do gênero [O].
- **Nota 56,9, confiança baixa [H].** O relatório não fez conta de unidade desta ideia.

Antes de codar, procure por até 30 minutos concorrentes de Bíblia infantil em PT e ES e anote no README.

## 3. Público, país e idioma de lançamento

- Pais cristãos [O, público do relatório] de crianças de 3 a 8 anos [H].
- Brasil, em PT-BR; depois México e Colômbia, em espanhol, e Portugal [O].

## 4. Oferta e preço

- **Observado:** o Little Ayah é pago; não há preço observado de app bíblico infantil.
- **Hipótese do teste [H]:**
  - `?p=a`: anual de fundador a R$ 79,90 (cheio de R$ 99,90), em pagamento único de 12 meses, sem renovação automática.
  - `?p=b`: 3 meses por R$ 29,90.
  - 3 histórias grátis e garantia de 7 dias; preço na landing e no vídeo, porque "é pago?" é objeção [O].

## 5. Funil e telas

**Começa como PWA.** O relatório marca a ideia como nativa, mas no Brasil app da categoria Kids não pode ter link de compra, e menor de 18 não recebe link [O]: a venda é na web, ao pai.

1. **Landing:** "Histórias da Bíblia narradas para o seu filho, 5 minutos por dia." Preço visível.
2. **Quiz:** faixa de idade, momento do dia e tema (coragem, gratidão, perdão ou amizade).
3. **História grátis:** áudio com as cenas, oração para repetir junto e jogo de 3 perguntas.
4. **E-mail** (sem telefone) e "sou maior de 18 e responsável" → mais 2 histórias → **paywall** → checkout.
5. **App:** Hoje, Trilha de 30 dias, modo noite e Conta, com push e áudio offline.

## 6. Funcionalidades (P0, P1, P2)

- **P0:** 30 histórias em PT-BR (narração, 2 cenas, oração e jogo); player offline; trilha; push; revisão no /admin (rascunho → revisada → publicada); paywall e Pix.
- **P1:** espanhol, reusando as imagens; mais 30 histórias; jogo de ordenar cenas.
- **P2:** app nativo.

## 7. IA no kie.ai: etapas, custo por pedido e teto

Os preços são de 23/12/2026 ("a partir de"), e 1 crédito ≈ US$ 0,005.

| Etapa | Modelo | Unidade | Créditos | US$ | Unidades por usuário |
|---|---|---|---|---|---|
| Roteiro de 3 histórias, com oração e perguntas (2.000 tokens de entrada, 4.500 de saída [H]) | Sonnet 5.6 | chamada | 3,9 | 0,0196 | 0 (10 chamadas, uma vez) |
| Folha de 12 personagens, em estilo fixo | nano-banana-pro | imagem | 18 | 0,09 | 0 (12, uma vez) |
| Cenas com a folha como referência | nano-banana-2 | imagem | 8 | 0,04 | 0 (60, mais 20% de refação) |
| Narração (~ 2.200 caracteres por história [H]) | ElevenLabs TTS | 1.000 caracteres | 5,6 | 0,028 | 0 (66 mil caracteres) |

- **Biblioteca do P0:** 0,20 + 1,08 + 2,88 + 1,85 = **~ US$ 6,0** (~ 1.200 créditos), no sub-teto de dev.
- **Custo por pagante:** **US$ 0** sob demanda, mais a biblioteca dividida pelos pagantes.
- **Grátis:** 3 histórias pré-geradas, a US$ 0, com limite de 3.
- **US$ 40:** a IA não limita as famílias. O teto paga ~ 8 lotes de 30 histórias em PT (~ US$ 4,90) ou ~ 19 traduções de lote para o espanhol (~ US$ 2,05), cada um com aval do usuário.
- **Pré-gerado:** tudo. **Sob demanda:** nada.
- **Confirmar:** se o nano-banana-2 mantém os personagens com a folha de referência, a voz infantil em PT-BR no kie.ai e os preços.

## 8. Dados específicos

- **Da criança, só** a faixa de idade: nada de nome, foto ou voz. O apelido é opcional e fica só no aparelho.
- Não pergunte denominação nem religião. Não foi verificado se o uso do app, por revelar religião, gera dado sensível na LGPD: confirme com advogado.
- **Tabelas:** `historias` (texto, versão, status, revisor e data), `revisoes` e `progresso` (pela conta do adulto).

## 9. Regras e riscos específicos

- **Conteúdo:** fiel ao texto bíblico, respeitoso, em linguagem de criança e com cuidado nas passagens duras (dilúvio, crucificação). Só vai ao ar o que um revisor humano aprovou (catequista, pastor ou professor de ensino religioso [H]). Imagens sem caricatura.
- **Texto bíblico:** os direitos das traduções não foram verificados. Use paráfrase infantil própria, com livro e capítulo, sem copiar versículo de tradução protegida.
- **Meta:** a política de atributos pessoais proíbe "Are you Christian?" [O]: fale do produto, nunca do público. No Pinterest, o anúncio não pode segmentar por crença religiosa [O].
- **Criança:** venda e comunicação para o adulto, sem perfilamento da criança para anúncio [O, ECA Digital].
- **Mercado:** a evidência vem de outra religião e de outro país [H].

## 10. Teste de validação e critérios (experimentais)

- **Teste:** 10 a 14 dias no BR, com R$ 1.000 a 2.000 de mídia, otimizando para história grátis ouvida até o fim [H]. No TikTok, legenda sem o nome do app e link fixado na resposta, o padrão dos 53% [H].
- **Métricas:** custo por história ouvida; paywall → compra; reembolso; dias de uso na 1ª semana.
- **Referência [H]:** a R$ 79,90, sobram ~ R$ 62 no 1º ano (taxas, 6% de imposto, R$ 6 de infra e suporte, 5% de reembolso); com CPC de R$ 2,20 [E3], o empate pede 3,5% de visitante → pagante.
- **Continuar [H]:** CAC por pagante ≤ R$ 62 e reembolso ≤ 5%.
- **Ajustar [H]:** história ouvida a ≤ R$ 3, mas paywall → compra < 2%: teste `b`.
- **Abandonar [H]:** depois de 2 lotes, história ouvida > R$ 8 e paywall → compra < 1%.

## 11. Critérios de aceite

- [ ] O funil roda no celular, sem pedir telefone.
- [ ] Nenhuma história vai ao ar sem revisor e data no /admin.
- [ ] O banco não tem dado da criança além da faixa de idade.
- [ ] Áudio e cenas funcionam offline depois de abertos.
- [ ] Nenhum anúncio ou texto diz ou sugere a religião do leitor.
- [ ] O livro de gastos mostra a biblioteca abaixo de US$ 7.
- [ ] O Pix de teste libera o acesso, e o reembolso revoga.

## 12. Fora do escopo

- Conta, foto, nome ou voz da criança.
- História com a criança como personagem.
- Doutrina de uma denominação.
- Chat com IA e app nativo.
