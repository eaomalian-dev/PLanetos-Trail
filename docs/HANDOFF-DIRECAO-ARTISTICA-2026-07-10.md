# Handoff completo — Direção Artística

**Projeto:** Planetos Trail / Atlas Vivo do Mundo Conhecido  
**Data:** 10 de julho de 2026  
**Estado:** direção consolidada; piloto em pré-produção; nenhuma pintura-mestra aprovada para integração.

## Atualização de Asshai — 11 de julho de 2026

- O usuário preferiu explicitamente **Asshai V1** a Asshai V2.
- V1 voltou a ser a referência oficial de trabalho, ainda em `review` e sem congelamento.
- V2 foi preservada como versão obsoleta e registro da exploração baseada no Thumbnail B.
- A próxima ação é produzir Asshai V3 como evolução controlada de V1, preservando pedra negra, vazio monumental, grandes portos e luz escassa.
- Não iniciar Stygai antes da avaliação humana de V3.
- Handoff específico e prevalente para essa decisão: `docs/HANDOFF-ASSHAI-2026-07-11.md`.

## Atualização de infraestrutura — 11 de julho de 2026

### Resultado da sessão autônoma

- A galeria de concept arts passou a ser gerada por uma fonte única e estruturada: `data/concept-arts.json`.
- Nenhuma imagem foi criada, editada, apagada, aprovada, rejeitada, substituída ou congelada nesta sessão.
- Yi Ti V3 permanece congelada e é a única identidade com style canon formal.
- Asshai V1 permanece em `review`, sem style canon e aguardando decisão explícita do usuário.
- Stygai V2, Carcosa V1, K'Dath V1 e Yeen V1 foram preservadas como estudos com avaliação planejada; isso não significa aprovação ou conclusão.
- As versões rejeitadas e obsoletas permanecem públicas e visíveis no histórico.

### Arquivos criados

- `data/concept-arts.json` — manifesto central com 13 entradas, sequência de produção e próxima ação oficial.
- `data/style-canons/yi-ti-v3.json` — representação estruturada do cânone de Yi Ti já congelado na Constituição e neste handoff.
- `scripts/concepts-lib.mjs` — leitura do manifesto e renderização determinística da galeria.
- `scripts/render-concepts.mjs` — gerador de `public/concepts/index.html`.
- `scripts/validate-concepts.mjs` — valida IDs, versões, estados, assets, relações de substituição, cânones e sincronização do HTML.
- `docs/PIPELINE-CONCEPT-ARTS.md` — procedimento completo de cadastro, promoção, validação, publicação e verificação.

### Arquivos alterados

- `public/concepts/index.html` — agora é gerado pelo manifesto, com painel automático, sequência de produção, seções por estado, badges e justificativas.
- `package.json` — adicionados `render:concepts`, `validate:concepts` e `prebuild`.

Nenhum arquivo PNG foi alterado.

### Decisões técnicas

1. O manifesto fica fora de `public/` para ser a fonte editorial central; o HTML estático é gerado no build para preservar exatamente `/concepts/index.html`.
2. O estado `reference` separa maquete e estudos composicionais de decisões sobre identidades visuais.
3. Estudos existentes cuja revisão ainda não ocorreu usam `planned`; presença de arquivo não equivale a aprovação.
4. O build falha se o HTML estiver desatualizado, se um asset não existir ou se houver inconsistências de governança.
5. Somente uma entrada `frozen` pode apontar para um style canon, e a validação exige descrição e notas.

### Testes e build

- `npm.cmd run validate:concepts` — aprovado: 13 entradas, 13 IDs únicos e todos os assets locais presentes.
- `npm.cmd run lint` — aprovado sem erros.
- Testes automatizados — não existe comando ou suíte de testes configurada no projeto.
- `npm.cmd run build` — aprovado com Next.js 16.2.10; compilação, TypeScript e geração estática concluídos.
- Build da Vercel — aprovado, incluindo geração e validação da galeria no `prebuild`.

### Deploy e verificação pública

- Deploy de produção concluído no projeto Vercel já vinculado `erikeon/planetos-trail`.
- Alias atualizado: `https://planetos-trail.vercel.app`.
- Galeria verificada com HTTP 200: `https://planetos-trail.vercel.app/concepts/index.html`.
- Os 13 caminhos de imagem registrados no manifesto foram verificados individualmente com HTTP 200.
- Yi Ti V3: `https://planetos-trail.vercel.app/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png` — HTTP 200.
- Asshai V1: `https://planetos-trail.vercel.app/concepts/exec-7ab41016-0caf-41c2-8899-13071e05f2ae.png` — HTTP 200.

### Problemas encontrados

1. O workspace continha um diretório `.git` vazio no nível superior e `Planetos-Trail` não era reconhecido como repositório Git; não havia histórico ou diff anterior disponível para comparação.
2. A tabela antiga “Folhas de estilo produzidas” contradiz a atualização mais recente ao chamar algumas identidades de aprovadas. A infraestrutura aplica a regra conservadora da atualização mais recente: somente Yi Ti V3 está congelada; Asshai está em avaliação; as demais permanecem planejadas.
3. A tentativa de manter o servidor local em segundo plano ficou pendente no ambiente e foi encerrada. A validação funcional foi concluída no deploy de produção, com build e HTTP 200.

### Próxima ação exata

**Avaliar Asshai V1 antes de produzir qualquer nova concept art.** Não alterar o status de Asshai nem iniciar a revisão de Stygai sem essa decisão humana.

## Atualização de sessão — 11 de julho de 2026

### Estado mais recente

- **Yi Ti V3 está aprovada e congelada.** Não produzir novas concept arts de Yi Ti sem solicitação explícita.
- Yi Ti V3 é obrigatória para Yin, Jinqi, Tiqui, Asabhad, Five Forts, tiles regionais, panoramas e edifícios.
- Asshai V1 foi preservada no workspace, publicada no host e apresentada como próxima identidade.
- **Asshai ainda não está aprovada nem congelada.** A próxima ação é receber avaliação do usuário e corrigir ou congelar sua linguagem.
- Nenhuma cidade foi integrada ao mapa público.
- Nenhuma das master paintings V1–V3 foi promovida a asset final.

### Links públicos de concept art

- Yi Ti V3 — aprovada e congelada: `https://planetos-trail.vercel.app/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png`
- Yi Ti V2 — obsoleta: `https://planetos-trail.vercel.app/concepts/exec-c7f8a6ac-7d2d-4b1b-ac33-8302336319d3.png`
- Asshai V1 — aguardando avaliação: `https://planetos-trail.vercel.app/concepts/exec-7ab41016-0caf-41c2-8899-13071e05f2ae.png`

Regra operacional: o usuário não consegue acessar facilmente arquivos internos do computador. **Toda imagem apresentada daqui em diante deve ser copiada para `public/concepts/`, publicada na Vercel e entregue por link do host verificado com HTTP 200.**

### Progresso revisado

- direção artística geral: aproximadamente 55%;
- região-piloto oriental: aproximadamente 55%;
- mapa completo de Planetos: aproximadamente 25–30%;
- trabalho total restante: aproximadamente 70–75%.

Essas porcentagens são estimativas de produção, não promessa de prazo. A maior parte restante é arte, validação cartográfica e níveis de detalhe, não código.

### Ordem exata de retomada

1. Avaliar Asshai V1.
2. Se necessário, produzir Asshai V2 com uma única correção dirigida.
3. Após aprovação explícita, congelar Asshai na Constituição e neste handoff.
4. Publicar e avaliar Stygai V2.
5. Repetir o processo para Carcosa, K'Dath e Yeen.
6. Somente depois das identidades congeladas, iniciar o tile final de Yin/Yi Ti.
7. Validar o tile de Yin contra a prancha oficial antes de implementar.
8. Continuar pelos tiles Grey Waste/K'Dath, Hidden Sea/Carcosa, Ash/Stygai e costa/Asshai.
9. Integrar níveis de zoom apenas após aprovação dos tiles.

### Arquivos novos preservados no workspace

- `public/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png` — Yi Ti V3 congelada.
- `public/concepts/exec-c7f8a6ac-7d2d-4b1b-ac33-8302336319d3.png` — Yi Ti V2 obsoleta, mantida para comparação.
- `public/concepts/exec-7ab41016-0caf-41c2-8899-13071e05f2ae.png` — Asshai V1 em avaliação.

### Próximo comando conceitual

Não gerar outra imagem automaticamente ao retomar. Primeiro abrir Asshai V1 pelo link público ou com `view_image`, comparar com seu cânone e aguardar aprovação/correções do usuário.

> Leia primeiro `docs/CONSTITUICAO-CRIATIVA.md`. Ela prevalece sobre protótipos e documentos anteriores.

## Estado geral

- Projeto completo: aproximadamente 30%.
- Região-piloto oriental: aproximadamente 55%.
- Cartografia-base e direção do relevo: estabelecidas.
- Linguagens arquitetônicas: estudadas e renderizadas.
- Pintura-mestra: três explorações produzidas; todas rejeitadas como asset final.
- Frontend: exibe somente a maquete-base, sem cidades definitivas.
- Deploy atual: `https://planetos-trail.vercel.app`.

O objetivo definitivo é uma gigantesca maquete artística de Planetos: geografia canônica preservada, relevo esculpido e cidades-miniatura deliberadamente ampliadas, reconhecíveis por arquitetura e silhueta.

## Pintura-mestra: estado e versões

Diretório dos renders:

`C:\Users\Woney\.codex\generated_images\019f4d17-9b4e-7df2-b4b8-1e4a626bdfc3`

### V1 — composição inicial

`exec-3219fb93-9ae2-4b6f-9e7f-f62f406a3334.png`

Acertos: Yi Ti como sistema urbano; K'Dath baixa e mineral; escala narrativa legível.  
Falhas: Carcosa, Stygai e Asshai congestionadas; Asshai vertical demais; Stygai sem leitura independente. **Não integrar.**

### V2 — corredor sudeste

`exec-5e5abf25-3b7e-40ee-afa4-c10eb3cd4814.png`

Acertos: Carcosa, Stygai e Asshai separadas; Asshai portuária e horizontal; Stygai no vale.  
Falhas: K'Dath desapareceu e houve deriva cartográfica no norte. **Não integrar.**

### V3 — reinserção de K'Dath

`exec-0dab9766-108f-4b9f-8b22-f469b946b9af.png`

Melhor referência de composição arquitetônica: cinco silhuetas distintas e cidades integradas ao relevo. Porém perdeu/deslocou ilhas e detalhes geográficos do norte. **É referência visual, não mapa final.**

### Decisão de produção

Não editar novamente a pintura inteira. Reconstruir por **tiles/patches geograficamente bloqueados**, preservando a matriz oficial e alterando somente áreas locais verificáveis.

## Decisões artísticas aprovadas

1. Geografia e escala narrativa são sistemas separados.
2. Costas, ilhas, rios, lagos, mares, montanhas e posições urbanas seguem o mapa oficial.
3. Cidades e monumentos podem ser muito ampliados para legibilidade.
4. Cidades são miniaturas arquitetônicas, nunca pins, ícones ou símbolos.
5. Relevo deve parecer maquete física: montanhas esculpidas, rios rebaixados, florestas com massa, desertos minerais e pântanos úmidos.
6. Cada landmark precisa ser reconhecível sem rótulo.
7. Cidades nascem da geografia: rios explicam portos, vales explicam expansão, montanhas explicam defesa.
8. A interface deve ser silenciosa e subordinada à pintura.
9. Zoom revela bairros, canais, pontes, campos, templos, portos, estradas, ruínas e necrópoles.
10. Fantasia genérica é proibida. Decisões devem ser canônicas ou inferências plausíveis.
11. Pinturas não são aprovadas apenas por beleza: precisam passar por teste cartográfico e de silhueta.

## Região-piloto

Yi Ti, Grey Waste, K'Dath, Carcosa, Asshai e Stygai. Yeen possui estudo, mas entra somente na expansão de Sothoryos.

## Yi Ti

### Decisão congelada em 11 de julho de 2026

**Yi Ti V3 foi aprovada e sua linguagem visual está congelada.** Não gerar novas concept arts de Yi Ti, salvo solicitação explícita do usuário. Todos os tiles, panoramas, cidades e edifícios da região devem usar V3 como referência obrigatória.

Asset público aprovado:

`https://planetos-trail.vercel.app/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png`

Arquivo no workspace:

`public/concepts/exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png`

Influências fixas: 60% China Tang, 20% China Song, 10% Coreia antiga e 10% fantasia de GRRM. Paleta fixa: jade, laca vermelha, bronze, ouro, marfim e telhas verdes. Elementos obrigatórios: pagodes, telhados curvos, muralhas, canais, pontes chinesas, pátios, jardins e dragões de pedra. Rejeitar Oriente Médio, Bizâncio, Roma, art déco, ficção científica, cúpulas islâmicas, arranha-céus e concreto moderno.

### Cânone pesquisado

- agricultura em mosaico, selvas, mais cidades que qualquer outra terra;
- cidades maiores que as ocidentais;
- Yin e Jinqi na costa do Jade Sea, Tiqui ao norte e Asabhad a oeste;
- rede de estradas pétreas e Five Forts na fronteira nordeste;
- civilização contínua antiquíssima com múltiplas capitais.

Fontes: `https://awoiaf.westeros.org/index.php/Yi_Ti`, `/Yin`, `/Five_Forts`, *The Lands of Ice and Fire — The East* e *The World of Ice & Fire*.

### Arquitetura aprovada

Civilização territorial, não uma única cidade. A linguagem definitiva é a de Yi Ti V3: reconstrução arqueológica imediatamente reconhecível como extremo-oriental, dominada por arquitetura Tang, complementada por Song, Coreia antiga e fantasia GRRM restrita à escala e ao refinamento.

Evitar: pagodas, Forbidden City, dragões, cópia direta do leste asiático e monumentalidade greco-romana.

## Asshai

### Cânone pesquisado

- ocupa as duas margens do Ash por léguas;
- muralhas poderiam conter quatro grandes cidades juntas;
- população de cidade-mercado, um edifício em dez iluminado;
- pedra negra oleosa que bebe luz;
- depende de navios para água e alimento;
- Ash negro de dia e fosforescente à noite.

Fonte: `https://awoiaf.westeros.org/index.php/Asshai`.

### Direção de Asshai V2 — em avaliação

O Thumbnail B foi escolhido como base oficial em 2026-07-11. Asshai V2 mantém monumentalidade urbana dominante, grandes plataformas, terraços e zigurates acumulados durante milênios. A arquitetura de pedra negra oleosa integra-se à topografia e reinterpreta Assíria, Babilônia, Pérsia antiga e templos escavados para Planetos. A fenda organiza a implantação sem competir com a massa construída. O porto colossal conecta-se diretamente ao eixo processional da cidade.

Evitar: lava, Mordor, Minas Morgul, castelos góticos europeus, espinhos, excesso de janelas e verticalidade que apague a leitura urbana. A imagem permanece em avaliação; não congelar Asshai nem iniciar Stygai sem aprovação explícita do usuário.

## Stygai

### Cânone pesquisado

- ruína no Ash, no Vale of Shadows, a nordeste de Asshai;
- vale estreito entre paredões tão altos que só recebe sol perto do meio-dia;
- temida até por shadowbinders; corpse city / City of the Night.

Fontes: `https://awoiaf.westeros.org/index.php/Stygai`, `/Vale_of_Shadows`, `/Ash_(river)`.

### Arquitetura aprovada

Poços retangulares escavados nos paredões; lâminas de pedra; câmaras em balanço; pontes de grandes lintéis; terraços sob saliências; fendas estreitas; vazios geométricos; um feixe frio de sol.

Evitar: catedral gótica, pináculos, cidade flutuante e estruturas sem ancoragem geológica.

## Carcosa

### Cânone pesquisado

- cidade lendária na margem sudeste do Hidden Sea, dentro das Mountains of the Morn;
- residência do exilado que reivindica ser o 69º yellow emperor;
- arquitetura oficialmente desconhecida.

Fonte: `https://awoiaf.westeros.org/index.php/Carcosa`.

### Inferência aprovada

Cidade bela e melancólica; relação distante com Yi Ti; torres finas de coroas bipartidas; galerias elevadas; ouro envelhecido; cerâmica amarela desbotada; palácios de água; observatórios; terraços montanhosos; ruínas habitadas.

Evitar: cidade maligna, horror lovecraftiano literal, gótico e cópia direta de Yi Ti.

## K'Dath

### Cânone pesquisado

- cidade semilendária numa planície a leste do Bleeding Sea;
- ao norte do Land of the Shrykes; Five Forts a sudoeste; Grey Waste a nordeste;
- reivindica ser a primeira e mais antiga cidade conhecida.

Fonte: `https://awoiaf.westeros.org/index.php/K%27Dath`.

### Arquitetura aprovada

Cidade baixa, larga e ciclópica na planície; blocos minerais intertravados; plataformas e terraplenos; templos escavados para baixo; portais monolíticos; pátios estranhos; poucos pilonos rombudos; fundações expostas pela erosão.

Evitar: cordilheira como implantação principal, pirâmides, zigurates e torres góticas.

## Yeen

### Cânone pesquisado

- ruína no Zamoyos;
- pedra negra oleosa em blocos que exigiriam doze elefantes para mover;
- abandonada há milênios; selva quase não toca o núcleo;
- reassentamentos terminaram em horror.

Fontes: `https://awoiaf.westeros.org/index.php/Yeen` e `docs/cidades/YEEN-PRE-URBANO.md`.

### Arquitetura aprovada

Antiguidade e massa, não altura; plataformas baixas; blocos colossais sem juntas; aberturas monolíticas; pátios vazios; núcleo original sem vegetação; árvores e raízes pressionam apenas o limite ou destroem construções posteriores; Zamoyos e pântanos explicam implantação.

Correção obrigatória: **não mostrar a selva engolindo o núcleo original**.

## Folhas de estilo produzidas

Modo: ferramenta integrada `imagegen`, categoria `stylized-concept`. Diretório:

`C:\Users\Woney\.codex\generated_images\019f4d17-9b4e-7df2-b4b8-1e4a626bdfc3`

### Selecionadas

| Identidade | Arquivo | Estado |
|---|---|---|
| Yi Ti V3 | `exec-37a8d0ca-c6f6-4f25-837e-3e63aa06d2d9.png` | aprovada e congelada; substitui V1 e V2 |
| Asshai | `exec-7ab41016-0caf-41c2-8899-13071e05f2ae.png` | aprovada |
| Stygai V2 | `exec-1041c844-2e74-4125-8c55-eb32f3cf71de.png` | aprovada; substitui V1 |
| Carcosa | `exec-d0ca0068-fbdc-4662-abea-c1faa3748cad.png` | aprovada |
| K'Dath | `exec-31785938-9ec5-413d-b7d6-95f4cdd3c8bd.png` | aprovada |
| Yeen | `exec-922d7e2d-bafd-4feb-aa80-e88115692a09.png` | aprovada com ressalva da selva |

### Rejeitadas

- Yi Ti V1: `exec-00c8a06d-5863-4200-86d4-d1d87dd38844.png` — ocidental demais.
- Stygai V1: `exec-41c4e83b-3a1f-40a1-97b6-756fa2a45eee.png` — gótica demais.

## Assets e arquivos do repositório

- `references/cartography/the-east-reference.jpg` — prancha oficial de trabalho, 2379×3580; não publicar.
- `public/atlas/the-east-maquette-v1.png` — base publicada, 1023×1537, sem cidades definitivas.
- Origem da base: `exec-8f59a550-4c90-4450-a603-d6859b6a666e.png`.
- `public/atlas/planetos-painted-atlas.png` — pintura antiga aposentada; geografia inventada.
- `src/components/living-atlas.tsx` — câmera, pan, zoom 500%, rótulos temporários.
- `src/app/globals.css` — composição de museu e responsividade.
- `docs/CONSTITUICAO-CRIATIVA.md` — autoridade artística.
- `docs/style-sheets/` — pasta criada, mas vazia: cópias desde `.codex` travaram.
- `docs/HANDOFF-V0.1.md` — documento antigo e obsoleto.

## Problemas não resolvidos

1. Gerador altera áreas supostamente bloqueadas em edições globais.
2. Pintura-mestra V3 é composição, não mapa final.
3. Uma imagem única não preserva geografia nem sustenta zoom profundo.
4. Base atual tem somente ~1,57 MP; zoom 500% amplia pixels.
5. Sistema de níveis de detalhe ainda não existe.
6. Style sheets continuam fora do workspace.
7. `Copy-Item` e `[IO.File]::Copy` desde `.codex` travaram por 30–120 s; investigar lock/antivírus/sincronização.
8. Alguns arquivos antigos exibem mojibake no PowerShell; preservar UTF-8.
9. Coordenadas dos rótulos são aproximadas.
10. Relação Asshai–Stygai pelo Ash precisa de validação pixel a pixel.
11. Carcosa é inferência forte e deve ser identificada como tal.
12. Texto constitucional antigo de K'Dath menciona montanhas; a pesquisa confirmou implantação principal em planície.

## Limitações técnicas

- `imagegen` aceita no máximo cinco `referenced_image_paths`.
- Built-in não fornece máscaras/coordenação rígida; edições locais podem alterar o quadro inteiro.
- Resolução gerada é boa para conceito, insuficiente para todos os níveis de zoom.
- Next.js 16.2.10; imagem atual usa `unoptimized` porque o otimizador atrasou capturas.
- Não há tile pyramid, canvas ou WebGL. Não adicionar tecnologia antes de fechar o pipeline artístico.
- Mordor Trail funciona principalmente porque as cidades já estão pintadas em `C:\Users\Woney\Mordor Trail\src\assets\map\middle-earth-panorama.png`. Não copiar seu HUD/SVG; copiar apenas o princípio de landmarks incorporados.

## Próximos passos, em prioridade

1. Copiar individualmente as seis folhas selecionadas para `docs/style-sheets/`.
2. Copiar V1–V3 para `references/master-studies/` com nomes `exploratory-rejected`.
3. Usar `the-east-reference.jpg` como controle e `the-east-maquette-v1.png` como overview.
4. Dividir o piloto em tiles sobrepostos:
   - Yi Ti / Jade Sea;
   - Grey Waste / Bleeding Sea / K'Dath;
   - Hidden Sea / Carcosa;
   - Ash corridor / Stygai;
   - Asshai / costa sudeste.
5. Começar pelo tile de Yi Ti, que define a escala narrativa.
6. Validar cada tile contra a matriz antes de gerar o seguinte.
7. Testar silhuetas sem nomes e em tamanho reduzido.
8. Criar níveis overview, regional e urbano com crossfade sem costura.
9. Só então integrar em `living-atlas.tsx`.
10. Revisar desktop/mobile, comparar com Mordor Trail, executar lint/build e publicar.
11. Depois expandir para Sothoryos, Yeen, Ulthos e restante do mundo.

## Como retomar exatamente daqui

1. Ler integralmente `docs/CONSTITUICAO-CRIATIVA.md` e este handoff.
2. Não modificar o frontend de imediato.
3. Inspecionar com `view_image` a matriz, a maquete-base, as seis folhas e V1–V3.
4. Reler o skill `imagegen/SKILL.md` antes de gerar imagens.
5. Tratar V3 como referência composicional, nunca geográfica.
6. Preservar versões e fazer uma única mudança dirigida por iteração.
7. Gerar o tile Yi Ti sem texto, pins ou UI.
8. Comparar com a matriz oficial antes de seguir a K'Dath.
9. Não implementar até os cinco tiles estarem aprovados.

## Critérios de conclusão do piloto

- geografia oficial imediatamente reconhecível;
- cinco identidades reconhecíveis sem nomes;
- terreno volumétrico e pictórico;
- cidades ampliadas, mas integradas;
- nenhuma aparência de ícone ou adesivo;
- zoom revela informação nova;
- ausência de placeholders/vetores simples;
- riqueza comparável ou superior ao Mordor Trail;
- revisão visual, não apenas build aprovado.

## Verificação

```powershell
npm.cmd run lint
npm.cmd run build
```

Projeto: `C:\Users\Woney\Nova pasta\Planetos-Trail`  
Deploy: `https://planetos-trail.vercel.app`
