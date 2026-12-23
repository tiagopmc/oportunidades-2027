# Prompt: App-brinquedo de efeito físico: o celular vira skate ou instrumento (TT-2)

> Cole este texto inteiro numa sessão nova do Claude Code. Ele tem duas partes: esta, específica da ideia, e a parte comum no fim (regras de execução, IA pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega).

## 1. Missão e definição de pronto

Construir um PWA de brinquedo: o celular vira skate ou instrumento, lendo acelerômetro e giroscópio (DeviceMotion e DeviceOrientation). No iOS, a permissão do sensor é pedida com um toque. A IA é mínima: no máximo, skins pré-geradas uma vez.

**Antes de construir, leia a seção 10.** A recomendação é tratar isto como laboratório de até 5 dias de trabalho, não como negócio [H]. Na mensagem inicial de pedidos (parte comum, item 10), pergunte se o usuário confirma o laboratório, e siga com mocks enquanto ele não responde.

**Pronto quando:**
- abre pelo link no iPhone e no Android, pede o sensor com um toque e reconhece 3 manobras e 3 instrumentos;
- funciona offline depois da 1ª visita;
- a compra das skins por Pix ou cartão libera na hora.

## 2. O que a pesquisa encontrou

- **O vídeo:** @cote___r (MX), 01/12/2026, "Esta App transforma tu Móvil en un Skate", com 1,8 mi de plays, 27 mil salvamentos e 1.332 comentários [O].
- **Intenção:** 33% de intenção forte nos 40 comentários do topo; 18% perguntam o nome e 15% falam em baixar. Pedido de preço e "é pago?" ficaram em 0% [O].
- **Comentários:** "Como se llama porfa" (4♥); "es solo para teléfono, o lo puedo jugar en ps4 o en PC?" (3.873♥); "solo para Apple" (777♥) [O].
- **Não observados:** nome do app, preço e monetização. A concorrência não foi pesquisada, e as cópias saem rápido [H, nota].
- **Leituras da nota [H]:** os pedidos de Android e PC mostram demanda reprimida. O padrão que gera download é legenda sem o nome, demonstração do efeito e resposta fixada com o link.
- **Na régua:** nota 50,1, a menor entre os jogos; recorrência 2 de 10; confiança baixa, por ser 1 vídeo.
- **Jogos em geral:** o gasto de UA em hypercasual caiu ~41% em um ano [E3, índice da AppsFlyer]. A web paga ~US$ 3–10 por mil partidas [E3, anedótico], e faturar US$ 5 mil por mês exigiria de 0,5 a 1,7 milhão de partidas [H].

## 3. Público, país e idioma de lançamento

- **Público:** jovens [O, nota]. Anúncios e compra só para 18+ [H]; o brinquedo não coleta dados.
- **Ordem:** MX em es-MX, depois BR em PT-BR e EUA [O, CSV].
- **Moeda:** MXN e BRL. No MX, só cartão pela conta dos EUA tem atrito alto; o relatório cita EBANX, dLocal Go e Hotmart [O]. O resto, veja a parte comum abaixo.

## 4. Oferta e preço

**Observado:** nenhum preço ou modelo de cobrança.

**Hipótese [H]:** grátis com 1 skin de skate e 2 instrumentos; pacote completo vitalício (12 skins e 4 instrumentos) por R$ 9,90 ou MXN 39. Sem anúncios e sem assinatura.

## 5. Funil e telas

1. **Abertura:** "Toque para ativar os sensores". No iOS, `DeviceMotionEvent.requestPermission()` e `DeviceOrientationEvent.requestPermission()` rodam dentro do toque, em HTTPS (confira a documentação da WebKit e da MDN). Se a pessoa negar, entra o modo toque, com instrução para reativar nos Ajustes.
2. **Segurança:** "segure firme, jogue sobre a cama ou o sofá, não arremesse e não use andando". Nenhuma manobra pede para soltar o aparelho.
3. **Calibração:** 2 s com o celular parado.
4. **Skate:** o desenho segue o ângulo do celular. Manobras propostas [H]: ollie (pico de aceleração vertical), kickflip (giro rápido no eixo longo) e shove-it (giro no eixo vertical). Som, pontos e combos.
5. **Instrumento:** chocalho (chacoalhar), "teremim" (inclinar muda altura e volume, no Web Audio) e tambor (toque com intensidade pelo movimento).
6. **Gravar 5 s (P1):** grava canvas e som no próprio aparelho (MediaRecorder) para postar; nada sobe ao servidor.
7. **Loja:** prévia das skins, Stripe Checkout, licença por e-mail e "restaurar compra".
8. **Computador (P1):** sem sensor, um modo teclado simples responde ao pedido de "¿en PC?".

Não há multijogador. Detector e sons rodam no aparelho; a vibração só existe em parte dos navegadores (conferir).

## 6. Funcionalidades (P0, P1, P2)

- **P0:** abertura, segurança, calibração, skate com 3 manobras, 3 instrumentos, offline, loja e uma página de desenvolvedor que grava traços do sensor para os testes.
- **P1:** gravar 5 s; modo teclado; mais manobras.
- **P2:** placar de manobras entre amigos; skins sazonais.

## 7. IA no kie.ai: etapas, custo por pedido e teto

| Etapa | Modelo | Unidade | Créditos e US$ | Unidades por pedido |
|---|---|---|---|---|
| Skins do skate (uma vez) | nano-banana-2 | imagem | 8 cr = US$ 0,04 | 0 (12 no desenvolvimento) |
| Arte dos instrumentos (uma vez) | nano-banana-2 | imagem | 8 cr = US$ 0,04 | 0 (4) |
| Recorte (uma vez) | Recraft Remove BG | imagem | 1 cr = US$ 0,005 | 0 (16) |

- **Custo único:** 16 × 0,04 + 16 × 0,005 = US$ 0,72. Com 2 refações por item, ~US$ 2,16, dentro dos US$ 10 de desenvolvimento.
- **Por pedido:** US$ 0, porque não há IA no uso.
- **Prévia grátis:** as skins grátis já vêm prontas; custam US$ 0.
- **Nos US$ 40:** nada previsto. Configure `AI_BUDGET_USD` = 10 [H], para que só o desenvolvimento possa gastar.
- **Sons:** sem IA no P0; use biblioteca com licença comercial confirmada ou síntese no Web Audio.
- **A confirmar:** se as skins saem prontas para o recorte; o id do modelo; a licença dos sons.

## 8. Dados específicos

- **Sensor:** os dados nunca saem do aparelho.
- **Tabelas:** `compras` e `licencas` (e-mail e aparelhos).
- **Eventos anônimos:** sensor permitido ou negado, sessão iniciada, manobras por sessão, gravação feita e compra.
- **Traços de teste:** só do aparelho do usuário, com aviso, guardados como fixtures dos testes.

## 9. Regras e riscos específicos

- **Segurança física:** queda do aparelho e lesão. Avisos fixos, nenhum incentivo a arremesso e nenhum desafio arriscado.
- **Permissão no iOS:** se negada, o modo toque precisa continuar divertido.
- **Cópias:** não copie nome, visual ou vídeo do app viral nem do criador.
- **Hit efêmero:** nada de desenvolvimento longo.
- **Menores:** sem anúncio para menores; compra só por maior de 18.

## 10. Teste de validação e critérios (experimentais)

**Faz sentido construir? Como negócio, não [H]:**
- a evidência é 1 vídeo, com 40 comentários lidos e 0% de pedido de preço;
- não há monetização observada, a recorrência é baixa e as cópias são rápidas;
- jogo grátis com instalação paga não fecha, e a web paga centavos por partida (nota de jogos).

**Como laboratório barato, talvez:** ele testa se uma demonstração orgânica traz tráfego e se alguém paga por skins. Só com a confirmação do usuário.
- **Laboratório [H]:** até 5 dias de trabalho, depois 14 dias com 10 vídeos orgânicos (MX e BR) no padrão da nota, sem mídia paga.
- **Continuar [H]:** ≥ 10 mil sessões com sensor ativado, D1 ≥ 22% (perto dos 22,6% do hypercasual Android no BR [E3]) e ≥ 1% das sessões ativadas comprando.
- **Abandonar [H]:** menos de 1.000 sessões depois de 10 vídeos, ou compra abaixo de 0,5%.
- **Se continuar:** o Basic Launch do CrazyGames é grátis, dura de 7 a 21 dias e mede tempo de jogo e retenção a partir de 500 partidas, sem monetizar [O].

## 11. Critérios de aceite

- [ ] No iPhone, a permissão só é pedida depois do toque; negada, o modo toque funciona.
- [ ] O detector reconhece as 3 manobras nos traços gravados (teste unitário), e o usuário valida em 1 iPhone e 1 Android.
- [ ] Os 3 instrumentos respondem sem atraso perceptível [H: até 50 ms].
- [ ] A tela de segurança aparece antes do primeiro uso.
- [ ] Funciona offline depois da 1ª visita.
- [ ] Pix e cartão de teste liberam as skins, e "restaurar compra" funciona.
- [ ] Nenhum dado do sensor chega ao servidor, conferido no código e nos logs.
- [ ] O e2e no Playwright roda com eventos de sensor simulados.

## 12. Fora do escopo

App nativo; anúncios; mídia paga; IA em tempo real; multijogador online; versão para console; som gerado por IA.
