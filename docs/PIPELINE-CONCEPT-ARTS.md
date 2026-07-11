# Pipeline de concept arts

Este documento define o fluxo operacional da galeria de concept arts do Planetos Trail. A fonte única de dados é `data/concept-arts.json`; `public/concepts/index.html` é um arquivo gerado e não deve ser editado manualmente.

## Mudança de direção: pinturas regionais

A produção principal deixa de ser organizada como uma sequência de cidades isoladas. A unidade de trabalho passa a ser uma região percorrível e conectada às suas vizinhas. Estudos urbanos continuam válidos como referências subordinadas, mas não definem sozinhos um tile final.

Antes de gerar uma pintura regional:

1. definir recorte, orientação, escala e sobreposição com os tiles vizinhos;
2. registrar entradas e saídas de rios, costas, montanhas, estradas e biomas;
3. bloquear relevo, hidrografia e percurso principal;
4. localizar assentamentos e infraestrutura como consequência desse sistema;
5. validar a jornada sugerida pela composição;
6. somente então desenvolver arquitetura, atmosfera e detalhes.

Cada item regional do manifesto deve registrar, nas notas ou em dossiê associado, seus vizinhos e conexões de borda. Uma pintura não pode ser congelada se rios, montanhas, costas, estradas ou escala contradisserem os trechos adjacentes.

O teste de aprovação principal é: **“Como é atravessar este lugar?”** Se a imagem responde apenas “como é esta cidade?”, ela ainda é um estudo urbano, não uma região final.

## Estrutura

- `data/concept-arts.json`: manifesto central, sequência de produção e próxima ação oficial.
- `data/style-canons/`: cânones formalmente congelados. Atualmente contém somente Yi Ti V3.
- `public/concepts/`: assets públicos em avaliação ou congelados e a galeria gerada.
- `public/concepts/archive/`: versões históricas, rejeitadas, obsoletas, planejadas e estudos.
- `scripts/render-concepts.mjs`: gera a galeria estática a partir do manifesto.
- `scripts/validate-concepts.mjs`: valida dados, relações, assets e sincronização da galeria.

## Como adicionar uma concept art

1. Copiar a imagem sem modificá-la para `public/concepts/` quando ela precisar de um link público direto. Usar `public/concepts/archive/` para estudos históricos que não precisam de URL curta.
2. Adicionar uma entrada a `data/concept-arts.json` com ID estável, cidade/região, versão, título, caminho público, status, data, descrição, justificativa, ordem e notas.
3. Usar `styleCanon: null` até que exista aprovação humana explícita e um arquivo de cânone correspondente.
4. Executar `npm run render:concepts`.
5. Executar `npm run validate:concepts`.
6. Revisar a galeria localmente antes de publicar.

Não reutilizar IDs. Para imagens substituídas, preservar a entrada e o arquivo antigos.

## Estados

- `frozen`: aprovado explicitamente e congelado como referência obrigatória. Exige descrição, notas e `styleCanon`.
- `review`: publicado e aguardando avaliação humana; não representa aprovação.
- `obsolete`: substituído por uma versão posterior; exige `replacedBy` com ID válido.
- `rejected`: rejeitado, mas preservado como histórico de direção artística.
- `planned`: estudo ou identidade cuja avaliação está planejada para uma etapa futura; não significa conclusão.
- `reference`: material cartográfico ou composicional útil, sem autoridade de cânone visual.

## Promoção de `review` para `frozen`

Somente realizar esta promoção após aprovação explícita do usuário.

1. Registrar a aprovação no handoff e, quando aplicável, na Constituição Criativa.
2. Criar `data/style-canons/<id>.json` usando apenas decisões já aprovadas.
3. Alterar o status da entrada para `frozen`, definir `frozenCanon: true` e associar `styleCanon`.
4. Atualizar a justificativa, as notas e a data sem apagar o histórico.
5. Atualizar a sequência de produção e a próxima ação oficial.
6. Regenerar e validar a galeria.

Nenhuma arte pode ser congelada, descongelada, substituída ou rejeitada sem decisão explícita do usuário.

## Marcar como `obsolete` ou `rejected`

Para `obsolete`, preservar a entrada original, explicar a substituição em `statusReason` e preencher `replacedBy`. Para `rejected`, registrar somente a justificativa já decidida e manter a imagem disponível. Nunca apagar versões históricas.

## Atualizar a galeria

```powershell
npm.cmd run render:concepts
npm.cmd run validate:concepts
```

O build executa esses dois comandos automaticamente por meio de `prebuild`. A validação falha se o HTML estiver desatualizado em relação ao manifesto.

## Validar e publicar

```powershell
npm.cmd run validate:concepts
npm.cmd run lint
npm.cmd run build
vercel.cmd --prod
```

Só publicar após validação, lint e build concluírem com sucesso. Não alterar `.vercel` nem improvisar outro projeto de destino.

Após o deploy, verificar a galeria e cada asset registrado. Exemplo:

```powershell
(Invoke-WebRequest -Uri 'https://planetos-trail.vercel.app/concepts/index.html' -UseBasicParsing).StatusCode
(Invoke-WebRequest -Uri 'https://planetos-trail.vercel.app/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png' -UseBasicParsing).StatusCode
```

Cada URL apresentada ao usuário deve responder com HTTP 200.

## Checklist operacional

- [ ] Decisão humana registrada, quando o status exigir aprovação ou rejeição.
- [ ] Imagem preservada sem alteração de pixels.
- [ ] Entrada adicionada ou atualizada no manifesto.
- [ ] Cânone criado somente para identidade explicitamente congelada.
- [ ] `npm run render:concepts` executado.
- [ ] `npm run validate:concepts` aprovado.
- [ ] Lint e build aprovados.
- [ ] Diff revisado, sem mudanças artísticas ou cartográficas acidentais.
- [ ] Deploy feito no projeto Vercel já configurado.
- [ ] Galeria e assets confirmados com HTTP 200.
- [ ] Handoff atualizado com a próxima ação exata.
