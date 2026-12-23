# Prompt: Estúdio de apps de nicho lançados com criadores (TT-3)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construa um estúdio B2B2C: um **app modelo** (PWA white-label) que vira, em poucos dias, o app próprio de um criador de conteúdo para a comunidade dele, com participação na receita. O primeiro modelo é de hábito de leitura, como o PLOT, lançado por uma criadora na França. A IA pelo kie.ai gera o conteúdo, e o criador aprova antes de publicar. Objetivo: fechar de 1 a 3 criadores piloto e lançar um app de verdade.

**Pronto quando:**
- o app modelo roda em produção num subdomínio por criador, com nome, cores, rosto e preço próprios;
- o criador faz o onboarding sozinho, do formulário ao aceite da minuta de contrato;
- cada venda grava a parte do criador e a do estúdio, e o painel do criador mostra isso;
- Pixel, CAPI e /admin seguem a parte comum abaixo.

## 2. O que a pesquisa encontrou

Pesquisa de 22/12/2026; links em `fontes_e_evidencias.md`, seção 2.

- **PLOT:** o vídeo "j'ai créé MON appli de lecture… PLOT" (08/11/2026) teve 193 mil plays, 1.037 comentários e 28% de intenção forte nos 40 de topo [O]. Há pedidos de Android (63♥) e "C'est payant ?" (20♥) [O].
- **Outros apps de criador:** o Sauté (receitas, FR) e o nissali.app (fé, FR, com 30% de intenção) [O]. Nos 3 vídeos de app de criador medidos, a intenção foi de 5% a 28% [O].
- **Leitura da nota [H]:** lançar um app para a própria comunidade foi o único caminho com intenção alta e marca própria ao mesmo tempo, e lançar só no iOS deixa intenção na mesa. Riscos: a audiência do criador e a retenção.
- **Não pesquisado:** concorrência, preço e receita [O]. Nota 53,5, E = 2, confiança baixa [H].
- **Participação na receita:** só há referência de outro serviço, a dublagem de canais. A Unilingo fica com 10% [O, reportado], e a Linguana cobra por divisão de receita [D].

## 3. Público, país e idioma de lançamento

- **Cliente do estúdio:** criadores com comunidade fiel [O], começando pelos de leitura (BookTok e Bookstagram) [H].
- **Usuário final:** os seguidores do criador.
- Brasil, em PT-BR; México e Espanha depois [O, países do relatório].

## 4. Oferta e preço

- **Observado:** nenhum preço de app de criador nas fontes; a objeção "é pago?" aparece [O].
- **Hipótese do teste [H]:**
  - **Ao usuário:** anual de fundador a R$ 49,90 (pagamento único de 12 meses) ou R$ 9,90 por mês, sem renovação automática, com 7 dias de amostra.
  - **Ao criador:** nada a pagar para entrar, 50% da receita líquida (depois de taxas, impostos e reembolsos), repasse mensal e contrato de 12 meses.
  - Números de minuta, a revisar por advogado.

## 5. Funil e telas

**É PWA**, que instala em Android e iPhone e atende aos pedidos de Android do PLOT; o nativo vem depois do teste.

- **Estúdio:** landing para criadores → formulário (nicho, rede, tamanho e 10 posts que o criador autoriza usar) → demo com a marca dele em 48 h → aceite da minuta → painel de vendas, repasse e aprovação de conteúdo.
- **App do criador:** landing com o rosto e o convite dele → quiz curto (meta de leitura e gêneros) → amostra → e-mail → paywall → checkout → app (Hoje, Desafios, Clube e Conta).

## 6. Funcionalidades (P0, P1, P2)

- **P0:** multi-inquilino por subdomínio; app de leitura (meta, desafio semanal, páginas lidas, perguntas do clube e sequência); gerador de conteúdo com aprovação; divisão por venda; painel do criador; onboarding com checklist, kit de posts e minuta.
- **P1:** Pixel e domínio por criador; assistente do clube por IA; repasse automático (avalie se o Stripe Connect atende criador no Brasil); modelo de receitas.
- **P2:** apps nativos; espanhol.

## 7. IA no kie.ai: etapas, custo por pedido e teto

Preços de 23/12/2026 ("a partir de"); 1 crédito ≈ US$ 0,005. No Haiku, a saída usa o preço oficial (US$ 0,50 por milhão) como teto.

| Etapa | Modelo | Unidade | Créditos | US$ | Unidades por usuário |
|---|---|---|---|---|---|
| Conteúdo do app: 52 desafios, 100 perguntas e textos na voz do criador (3.000 tokens de entrada e 5.000 de saída [H]) | Sonnet 5.6 | chamada | 4,5 | 0,0224 | 6 por criador, uma vez |
| Ícone, abertura e 20 ilustrações, mais 30% de refação | nano-banana-2 | imagem | 8 | 0,04 | 29 por criador, uma vez |
| P1: assistente do clube (2.000 de entrada e 200 de saída) | Haiku 5.5 | mensagem | 0,04 | 0,00022 | até 20 por mês [H] |

- **Custo por criador:** 6 × 0,0224 + 29 × 0,04 = **~ US$ 1,29** (~ 260 créditos).
- **Custo por usuário pagante:** **US$ 0** sob demanda no P0; no P1, com o assistente no limite, US$ 0,05 por ano.
- **Grátis:** a amostra é pré-gerada e custa US$ 0. Limite: 7 dias, 1 desafio e 5 perguntas.
- **US$ 40:** cabem ~ 30 apps de criador. Com o assistente ligado, cada US$ 1 cobre ~ 19 usuários por ano no limite.
- **Pré-gerado:** o conteúdo de cada criador. **Sob demanda:** só o assistente (P1).
- **Confirmar:** preços, ids e tokens reais; o criador manda os próprios posts como texto, sem raspagem.

## 8. Dados específicos

- **Tabelas:** `criadores`, `contratos` (versão, aceite, data e IP), `inquilinos`, `conteudos` (gerado → aprovado → publicado), `vendas` e `repasses` (parte de cada um) e `usuarios`, com RLS por inquilino.
- O criador vê só números agregados do app dele, nunca e-mail ou dado de usuário [H].
- Quem é controlador dos dados (o estúdio, o criador ou os dois) não foi verificado: confirme com advogado.

## 9. Regras e riscos específicos

- **Contrato (minuta para advogado) [H]:** prazo, percentual e base de cálculo; repasse com relatório; quem paga taxas, reembolsos e chargebacks; código do estúdio, marca e conteúdo do criador; licença de nome e imagem; dados; saída com 60 dias de aviso e acesso do pagante até o fim do período. Nota fiscal do repasse e imposto do criador: não verificado, confirme com contador.
- **Dependência do criador:** o app vive da audiência dele [H]. Feche mais de um piloto e meça a retenção sem posts novos.
- **Preço:** "é pago?" é objeção [O]; teste o preço na pré-venda.
- **Meta:** a Meta pede anúncios de parceria entre os formatos [D], e o endosso exige autorização escrita do criador [O].
- **Conteúdo:** só o que o criador tem direito de usar, sem trecho de livro protegido.
- **Separação:** nenhum negócio do usuário entra como criador, canal ou parceiro.

## 10. Teste de validação e critérios (experimentais)

- **Lado criador, em 21 dias [H]:** 30 criadores de leitura em PT-BR, de 20 mil a 300 mil seguidores, abordados com uma demo na marca de cada um.
- **Lado usuário, 14 dias depois do lançamento [H]:** posts e stories do criador, mais R$ 500 a 1.000 em anúncio de parceria.
- **Métricas:** abordagens → pilotos; alcance → visitas → amostra → compra; reembolso; D7 e D30.
- **Continuar [H]:** ≥ 1 piloto assinado, ≥ 50 compras em 14 dias, reembolso ≤ 5% e D7 ≥ 40%.
- **Ajustar [H]:** amostra grande (≥ 500 pessoas), mas compra < 1% dela: teste preço e oferta.
- **Abandonar [H]:** nenhum piloto em 30 abordagens, ou menos de 15 compras no lançamento.

## 11. Critérios de aceite

- [ ] Um 2º criador sobe só com configuração, sem mudar código.
- [ ] Nada vai ao ar no app do criador sem a aprovação dele.
- [ ] Cada venda grava as duas partes, e o reembolso desconta das duas.
- [ ] O teste de RLS impede um inquilino de ver dados de outro.
- [ ] O painel do criador mostra só números agregados.
- [ ] A minuta traz o aviso "revisar com advogado" e registra o aceite.
- [ ] O livro de gastos mostra o custo de IA por criador.

## 12. Fora do escopo

- Apps nativos e lojas.
- Raspagem das redes do criador.
- Pagamento antecipado ao criador ou garantia mínima.
- Um 2º modelo de app antes de o de leitura passar.
