---

# Parte comum: vale para qualquer ideia desta lista

Se a parte específica acima contradisser algo daqui, vale a parte específica.

## 1. Como trabalhar

- **Trabalhe sozinho**, do início ao fim. Pare só para pedir contas e chaves ao usuário, todas numa mensagem só (lista no item 10). Enquanto elas não chegam, siga em modo de teste, com mocks.
- **Antes de codar**, escreva no `README.md` do repositório um plano curto: telas, rotas, tabelas e a ordem de trabalho.
- **Ordem de trabalho:** implemente o P0, publique e teste. Faça o P1 se sobrar tempo, e anote o P2.
- **Commits** pequenos e frequentes. Nenhum segredo no git: as chaves vão em `.env.local`, fora do git, e nas variáveis da hospedagem.

## 2. Regras de execução (CLAUDE.md global do usuário)

- **Nesta máquina, só três coisas:** git, leitura e edição de arquivos. Nada de navegador, build, testes, `npm install`, scripts, banco, servidor de dev, vídeo ou ffmpeg.
- **Todo o resto roda num servidor temporário da Hetzner:** build local, testes, Playwright, geração de conteúdo, scripts e processamento de vídeo.
  - **Antes:** prepare os scripts antes de criar o servidor.
  - **Durante:** crie e use o servidor exatamente como o CLAUDE.md descreve: menor tipo, etiqueta `temporaria=1`, ordem de regiões, SSH com o known_hosts próprio.
  - **Depois:** traga só o resultado. Apague o servidor antes de analisar, mesmo se algo falhar. Confira IP, volume e snapshot.
- **O build de produção** roda na plataforma de hospedagem, a partir do push no GitHub.
- **O produto, quando no ar,** roda na infraestrutura dele: hospedagem, banco e filas. Nunca rode o produto nesta máquina.

## 3. Separação de projetos

- **É um negócio novo e independente.** Repositório, banco, conta de pagamento, domínio, e-mail, Pixel e chave do kie.ai são **novos e só desta marca**.
- **O que não reaproveitar:** contas, marcas, clientes, listas ou código de outros negócios do usuário.
- **O que pode:** módulos genéricos deste projeto (quiz, checkout, PWA, módulo de IA) podem ser escritos para reuso futuro.
- **Marca:** o nome fica numa constante única (`BRAND`). Ele e o domínio são confirmados pelo usuário.

## 4. IA: só pelo kie.ai, com teto de US$ 50

### 4.1 Integração (documentação lida em 23/12/2026)

Confira em https://docs.kie.ai antes de codar e não escreva de memória.

- **Autenticação.** Base `https://api.kie.ai`, cabeçalho `Authorization: Bearer $KIE_API_KEY`. A chave fica só no servidor, nunca no navegador.
- **Erros.** Voltam com HTTP 200 e `code` diferente de 200 no corpo. Sempre cheque `code` e `msg`.
- **Tarefas assíncronas** (imagem, vídeo, música e 3D):
  - crie a tarefa com `POST /api/v1/jobs/createTask`, passando `model` e `input` (cada modelo tem sua página de parâmetros em docs.kie.ai/market);
  - a Suno tem uma API própria: veja docs.kie.ai/suno-api;
  - receba o resultado pelo `callBackUrl` ou consulte `GET /api/v1/jobs/recordInfo?taskId=...`, com os campos `state` (success ou fail), `resultJson` (URLs do resultado), `creditsConsumed` e `failMsg`;
  - prefira o callback, autenticado com um segredo na URL e reconferido pelo `recordInfo`, com consulta periódica de reserva.
- **Texto (chat)** é síncrono.
  - Para Claude, use `POST https://api.kie.ai/claude/v1/messages`, no formato Messages da Anthropic: `model`, `messages`, `max_tokens`, `tools`, `stream`.
  - `stream` vem `true` por padrão; mande `false` quando não precisar de streaming.
  - A resposta traz `usage` e `credits_consumed`.
  - Para JSON confiável, peça a resposta por uma tool com `input_schema` e valide com zod. Se vier inválido, refaça uma vez. Trate `stop_reason`.
  - Use o id exato do modelo que está na página dele em docs.kie.ai/market/claude.
  - GPT e Gemini têm endpoints próprios: veja a página de cada modelo.
- **Modelos de texto padrão.**
  - Claude Sonnet 5.6, para conteúdo e raciocínio.
  - Claude Haiku 5.5, para tarefas de alto volume (chat, classificação, resumos curtos).
  - Claude Opus 5.6 só onde a qualidade pedir e o orçamento aguentar.
  - A escolha final é do usuário.
- **Limite de requisições.** São 20 novas tarefas de geração a cada 10 s por conta. Acima disso volta `code` 429 e a tarefa **não** entra na fila. Use fila própria com concorrência de até 5 e backoff exponencial.
- **Retenção.** O kie.ai apaga o que gerou em 14 dias. Baixe o resultado assim que a tarefa terminar e guarde no seu storage (Supabase Storage ou Cloudflare R2).
- **Arquivos do cliente** (foto, áudio, vídeo): use a File Upload API do kie.ai (base64, stream ou URL) ou uma URL assinada do seu storage.
- **Saldo.** `GET https://api.kie.ai/api/v1/chat/credit` devolve em `data` os créditos restantes.
- **Preço.** 1 crédito vale cerca de US$ 0,005, ou seja, US$ 1 compra uns 200 créditos. Tarefa que falha não é cobrada. A parte específica traz o custo por pedido com os preços de 23/12/2026. Reconfira em https://kie.ai/pricing no dia.

### 4.2 Teto de gasto: US$ 50 no total (desenvolvimento + clientes), cerca de 10.000 créditos

**Camada 1, na conta.**
- Crie uma **chave do kie.ai só deste projeto**. Configure no painel o limite de uso da chave: o kie.ai oferece limites por hora, por dia e total.
- Se der, use um saldo dedicado de no máximo US$ 50. Explique ao usuário como fazer e confirme com ele.

**Camada 2, no código.** Um módulo único `ai/` concentra tudo; nenhuma chamada ao kie.ai acontece fora dele.
- **Livro de gastos.** Tabela `ai_ledger`, com estas colunas:
  - id, ts e ambiente (dev ou prod);
  - task_id, modelo, uso (por exemplo, "prévia" ou "final") e ref do pedido ou usuário;
  - creditos_estimados, creditos_cobrados, usd e status.
- **Preço por modelo** em config, em créditos por unidade, sempre do lado conservador.
- **Antes de cada chamada:** a soma de `gasto_confirmado + reservado_em_voo + estimativa` tem de ser no máximo `AI_BUDGET_USD` (padrão 50). Se passar, a chamada é **bloqueada**.
- **Depois da chamada:** grave o custo real (`creditsConsumed` ou `credits_consumed`) e libere a reserva.
- **Reconciliação a cada hora** com o saldo do kie.ai. Se o gasto real divergir do livro em mais de 10%, pare a IA e avise o admin.
- **Alertas** por e-mail ao admin em 50%, 80% e 100% do teto.
- **Em 100% do teto:**
  - as funções de IA mostram uma mensagem amigável ("geração pausada, voltamos em breve");
  - **o checkout fecha** para o que dependa de IA, para não cobrar por algo que não dá para entregar;
  - pedidos já pagos ficam numa fila de prioridade e o admin é avisado;
  - o usuário pode subir o teto pelo `/admin`, com confirmação dupla.
- **Sub-tetos:**
  - `AI_DEV_BUDGET_USD`, padrão 10, para desenvolvimento e testes;
  - `AI_PREVIEW_BUDGET_USD`, padrão 40% do teto, para prévias grátis;
  - limite de prévias por e-mail, por IP e por dia;
  - limite de gerações por pedido (por exemplo, 1 mais 2 refações).
- **Testes automatizados usam mocks do kie.ai.** Nunca há chamada real no e2e. Só o teste final de fumaça faz de 1 a 3 chamadas reais, contadas no sub-teto de dev.
- **Painel `/admin` → IA:**
  - gasto por dia, por modelo e por uso;
  - custo médio por pedido e por prévia;
  - quantos pedidos ainda cabem no teto;
  - saldo do kie.ai;
  - botão para pausar a IA.

## 5. Pilha padrão (troque se a parte específica ou o usuário pedir)

- **Aplicação:** Next.js (versão estável atual, App Router), TypeScript estrito, Tailwind e zod.
- **Banco e arquivos:** Supabase, com Postgres, Auth por link mágico, Storage e RLS. Migrações SQL versionadas.
- **Hospedagem:** Vercel Pro, ou Netlify ou Cloudflare. O plano Hobby da Vercel não permite uso comercial. Use filas e cron da hospedagem ou do Supabase.
- **E-mail:** Resend, com domínio verificado. Configure também como SMTP do Supabase Auth, porque o SMTP padrão tem limite baixo.
- **Pagamento:** Stripe, numa **conta nova da marca**.
  - **Brasil:** Checkout em BRL com cartão e Pix.
  - **Pix é assíncrono:** trate `checkout.session.async_payment_succeeded` e `..._failed`.
  - **Webhook:** com verificação de assinatura e idempotência por id do evento.
  - **Assinatura ou B2B recorrente:** Stripe Billing, com portal do cliente para cancelar.
  - **Outros países:** moeda local e cartão.
  - Consulte a documentação atual da Stripe; não escreva de memória.
- **Idioma:** todos os textos num dicionário, para traduzir sem mexer no código.

## 6. Medição

- **Eventos internos** numa tabela `eventos`, com `anon_id` em cookie primário: visita, início e fim do funil, lead, paywall ou oferta, checkout, compra, reembolso, uso no D1 e no D7, mais os eventos da parte específica. Guarde as UTMs e a variante de preço.
- **Meta Pixel e Conversions API**, com o mesmo `event_id` no navegador e no servidor para deduplicar. `Purchase` sai do webhook, com valor e moeda. Teste com o `test_event_code`.
- **Consentimento (LGPD):** banner de cookies. Pixel e CAPI de marketing só depois do aceite, com o aceite registrado. Avise o usuário que isso reduz o sinal.
- **Painel `/admin`** (só `ADMIN_EMAILS`):
  - funil por dia, por criativo (`utm_content`) e por variante;
  - campo de gasto de mídia diário, com custo por etapa, CAC e conversão;
  - critérios do teste da parte específica, marcados como **experimentais**;
  - pedidos e reembolsos;
  - aba de IA (item 4.2).

## 7. Dados e privacidade

- **LGPD:** política de privacidade, base legal de cada dado, exclusão de conta pelo próprio usuário e coleta mínima.
- **Crianças:** venda e comunicação são **para o adulto**. Da criança, colete o mínimo; se der, só a idade, como pede o ECA Digital (Lei 15.211). Nada de conta de criança.
- **Imagem e voz de pessoas reais:**
  - só com consentimento explícito do titular ou do responsável, registrado com data e texto;
  - nada de famosos, nem de terceiros sem autorização;
  - rótulo de "gerado com IA" onde a lei ou a plataforma pedir.
- **Fotos e vídeos dos clientes:** retenção curta, com remoção automática depois de X dias (a parte específica define X). Cliente pode pedir para apagar antes.

## 8. Consumidor e marketing honesto

- **Arrependimento (CDC):** 7 dias em compra online, sem exceção para conteúdo digital no Brasil. Ofereça reembolso fácil, por botão sempre que der.
- **Assinatura:** preço, intervalo de cobrança, renovação e cancelamento sempre claros, com aviso antes de renovar e cancelamento em um clique.
- **Proibido inventar:** depoimento, número de clientes, nota de loja, selo ou urgência (contador falso).
- **Proibido prometer:** resultado de saúde, de aprendizado ou financeiro.
- **Políticas da Meta:** respeite as de saúde, finanças, atributos pessoais, assinaturas e IA. A parte específica aponta o que pesa.

## 9. Qualidade

- **Testes unitários (Vitest):** da lógica principal e do módulo `ai/`, com teto, reserva, bloqueio e reconciliação.
- **Teste e2e (Playwright):** do funil inteiro em viewport de celular, com mocks do kie.ai e Stripe em modo de teste, rodando no servidor temporário.
- **Desempenho:** Lighthouse mobile da landing com performance de pelo menos 85 e LCP abaixo de 2,5 s.
- **Acessibilidade:** nível AA.
- **Logs:** sem dado pessoal.

## 10. O que pedir ao usuário logo no início

1. Nome e domínio. Na falta deles, use o subdomínio da hospedagem.
2. Supabase: URL, anon key e service role, ou acesso para criar o projeto.
3. Stripe: chaves de teste agora e de produção depois, com Pix ativado no Brasil.
4. **Chave do kie.ai dedicada a este projeto, com limite configurado.**
5. Resend: API key e domínio.
6. Meta: ID do Pixel, token da CAPI e `test_event_code`.
7. Repositório no GitHub (privado) e projeto na hospedagem.
8. Dados da empresa para as páginas legais: razão social, CNPJ e e-mail de suporte.
9. `ADMIN_EMAILS`.
10. O que a parte específica pedir a mais.

## 11. Entrega final ao usuário (curta, em português)

- URLs: site, `/admin` e repositório.
- O que está em modo de teste e como passar para produção.
- **Gasto de IA:** no desenvolvimento e no total, quanto resta do teto de US$ 50 e quantos pedidos ainda cabem.
- Pendências, decisões que ficaram para ele e escorregões, sem esconder.
- Confirmação de que nenhum servidor temporário ficou ligado.
