# Handoff — Site MVP

**Projeto:** Planetos Trail / Atlas Vivo do Mundo Conhecido  
**Data:** 11 de julho de 2026  
**Objetivo imediato:** publicar rapidamente uma versão navegável, coerente e apresentável do site, sem esperar a conclusão de toda a produção artística.

## Decisão desta etapa

O projeto entra agora em uma fase de **MVP público**. A prioridade deixa de ser concluir todas as concept arts antes de tocar no frontend. O site deve ser finalizado com os assets aprovados ou seguros que já existem, mantendo a arquitetura preparada para substituí-los por tiles definitivos depois.

O MVP não declara o atlas artisticamente concluído. Ele entrega uma experiência funcional e pública enquanto a produção visual continua em versões posteriores.

## Mudança de direção artística — regiões e jornada

A partir de 11 de julho de 2026, a unidade principal do Planetos Trail é a **região**, não a cidade. Esta decisão prevalece sobre instruções anteriores que organizem a produção como catálogo, sequência ou coleção de cidades.

O objetivo é reconstruir a experiência de viajar pelo extremo leste de Essos. Toda nova pintura deve responder: **“Como é atravessar este lugar?”** A geografia deve organizar a composição; cidades, fortalezas, portos, aldeias, agricultura, ruínas e monumentos surgem como partes do território.

Cada região é um trecho do mapa contínuo final. Nenhum novo tile pode ser tratado como concept art autônoma: ele deve preservar escala e encaixes de rios, montanhas, costas, estradas e biomas com os tiles vizinhos.

Primeiros recortes conceituais:

- **Grande Planície Imperial de Yi Ti:** capital imperial, cidades satélites, arrozais, canais, pontes monumentais, estradas imperiais, templos, jardins, fortalezas, aldeias, rios e portos fluviais.
- **Vale de Asshai:** Porto de Asshai, cidade monumental, Rio Ash, pedreiras de pedra negra, muralhas, plataformas, planícies negras, Stygai ao fundo, fortalezas abandonadas e estradas quase vazias.

Antes da próxima produção visual, criar ou atualizar o dossiê territorial da região, definir seus vizinhos e bloquear primeiro geografia e jornada. A arquitetura é uma etapa posterior.

## Fonte de verdade

Antes de alterar arte ou decisões de identidade, consultar nesta ordem:

1. `docs/CONSTITUICAO-CRIATIVA.md`;
2. `docs/HANDOFF-ASSHAI-2026-07-11.md`;
3. `docs/HANDOFF-DIRECAO-ARTISTICA-2026-07-10.md`;
4. `data/concept-arts.json`;
5. este handoff, que prevalece somente quanto à estratégia de entrega rápida do site.

## Estado confirmado

- O frontend em Next.js já possui mapa em tela cheia, pan, zoom e composição responsiva.
- A base pública atual é `public/atlas/the-east-maquette-v1.png`.
- O deploy está vinculado ao projeto Vercel `erikeon/planetos-trail`.
- URL pública: `https://planetos-trail.vercel.app`.
- A galeria estática está em `/concepts/index.html` e é gerada por `data/concept-arts.json`.
- Yi Ti V3 está aprovada e congelada.
- Asshai V1 é a referência preferida pelo usuário, mas continua em revisão.
- Asshai V2 é obsoleta.
- Asshai V3 ainda não foi produzida.
- Nenhum tile regional definitivo foi aprovado ou integrado ao mapa.
- Stygai, Carcosa, K'Dath e Yeen permanecem estudos; sua existência não equivale a aprovação final.

## Escopo obrigatório do MVP

1. Uma entrada clara e visualmente forte para o Atlas Vivo do Mundo Conhecido.
2. Mapa oriental navegável com pan e zoom funcionando em desktop e mobile.
3. Controles discretos de zoom, recentralização e ajuda básica.
4. Rótulos e pontos de interesse existentes tratados como conteúdo provisório, sem afirmar que são pinturas urbanas finais.
5. Painel ou cartão contextual curto para as regiões disponíveis.
6. Acesso visível, mas secundário, à galeria de concept arts.
7. Estados de carregamento e falha de imagem aceitáveis.
8. Metadados, título, descrição e aviso de fan project não comercial.
9. Responsividade, acessibilidade básica e suporte a redução de movimento.
10. Build, lint e deploy de produção validados.

## Fora do escopo do MVP

- Pintura definitiva de Planetos inteiro.
- Cinco tiles orientais finalizados.
- Zoom urbano com bairros e edifícios individuais.
- WebGL, canvas, tile pyramid ou nova infraestrutura cartográfica.
- Congelamento automático de Asshai, Stygai, Carcosa, K'Dath ou Yeen.
- Substituição da geografia por qualquer uma das master paintings rejeitadas.
- Declaração de que concept arts em revisão são arte final.

## Regras artísticas que continuam obrigatórias

- Não usar pins ou ícones genéricos como substitutos de cidades definitivas.
- Não integrar as master paintings V1–V3 como mapa final.
- Preservar a maquete oriental atual como overview até haver tiles aprovados.
- Yi Ti V3 não deve ser regenerada ou reinterpretada sem pedido explícito.
- Asshai V3, se produzida, deve evoluir de V1 e preservar pedra negra, vazio monumental, grandes portos e luz escassa.
- Não iniciar uma nova rodada de Stygai antes da avaliação humana de Asshai V3.
- Toda arte em avaliação deve ser identificada como estudo, nunca como versão final.

## Ordem exata de execução

1. Auditar `src/components/living-atlas.tsx`, `src/app/page.tsx` e `src/app/globals.css`.
2. Corrigir primeiro qualquer problema funcional, responsivo ou de acessibilidade que impeça o uso do mapa.
3. Refinar a apresentação inicial e a hierarquia da interface sem competir com a pintura.
4. Garantir que a experiência funcione usando `the-east-maquette-v1.png`, sem depender de arte nova.
5. Integrar acesso discreto à galeria de concepts e o aviso de obra em desenvolvimento.
6. Executar `npm.cmd run lint` e `npm.cmd run build`.
7. Fazer revisão visual local em viewport desktop e mobile.
8. Corrigir regressões encontradas na revisão.
9. Publicar na Vercel e verificar a página principal, a galeria e os assets essenciais com HTTP 200.
10. Somente após o MVP estar estável, retomar Asshai V3 e o pipeline de tiles regionais.

## Critérios de conclusão

O MVP está pronto quando:

- a página abre sem erros;
- o mapa carrega e pode ser explorado por mouse, toque e teclado onde aplicável;
- zoom e recentralização são compreensíveis;
- não há overflow destrutivo ou conteúdo inacessível em telas pequenas;
- a interface não apresenta estudos como arte aprovada;
- a galeria continua sincronizada com o manifesto;
- lint e build passam;
- o deploy de produção responde HTTP 200;
- a versão pública foi verificada visualmente em desktop e mobile.

## Verificação técnica

```powershell
npm.cmd run validate:concepts
npm.cmd run lint
npm.cmd run build
```

Depois do deploy, verificar:

- `https://planetos-trail.vercel.app`
- `https://planetos-trail.vercel.app/concepts/index.html`
- `https://planetos-trail.vercel.app/atlas/the-east-maquette-v1.png`

## Próxima ação imediata

**Não produzir novas pinturas. Primeiro converter `docs/BLUEPRINT-REGIONAL-LESTE-ESSOS.md` em matriz cartográfica sobre a referência oficial, com recortes, coordenadas, sobreposições e costuras. O frontend pode continuar usando os assets existentes, mas nenhuma arte regional nova começa antes desse bloqueio.**
