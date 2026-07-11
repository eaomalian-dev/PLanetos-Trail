# Handoff — V0.1 oriental (OBSOLETO)

> Este documento descreve uma fase anterior. Para retomar o projeto, leia `docs/HANDOFF-DIRECAO-ARTISTICA-2026-07-10.md` e `docs/CONSTITUICAO-CRIATIVA.md`.

## Identidade

**Título:** Atlas Vivo do Mundo Conhecido  
**Subtítulo e projeto:** Planetos Trail

O objetivo central é apresentar uma viagem ao desconhecido, revelando a vastidão, antiguidade e estranheza das regiões pouco representadas do mundo conhecido.

## Estado da entrega

A V0.1 contém uma base cartográfica explorável do extremo leste de Essos, norte de Sothoryos e costa conhecida de Ulthos. Ela não contém arte urbana definitiva nem animações. Yeen é o primeiro protótipo futuro, ainda na fase de validação territorial.

## Arquitetura

- `src/components/living-atlas.tsx`: câmera e camadas SVG de continentes, relevo, hidrografia, biomas, ilhas, reservas urbanas e rótulos.
- `src/data/atlas.ts`: locais, coordenadas, nível de fidelidade e evidências separadas em cânone, inferência e especulação.
- `src/data/civilizations.ts`: identidades culturais e emocionais.
- `src/app/globals.css`: materialidade, composição e responsividade.
- `docs/CONSTITUICAO-CRIATIVA.md`: autoridade artística e filosófica.
- `docs/CIVILIZACOES.md`: organização conceitual das culturas.
- `docs/cidades/YEEN-PRE-URBANO.md`: pré-requisitos para o primeiro estudo arquitetônico.

## Camadas presentes

1. hidrografia e mares;
2. massas continentais;
3. relevo;
4. biomas;
5. rios;
6. ilhas;
7. marcadores temporários;
8. rótulos.

Atmosfera e animações possuem lugar previsto na arquitetura, mas foram deliberadamente excluídas desta versão.

## Regra de pesquisa

Cada local recebe nível de fidelidade de 1 a 4. Todo conteúdo precisa identificar fatos canônicos, inferências justificadas e especulação artística. Quanto mais documentado o lugar, menor a liberdade de interpretação.

## Yeen

Antes de qualquer arquitetura, é necessário aprovar:

- escala das ruínas;
- posição no Zamoyos;
- distância da foz e relação com Zamettar;
- pântanos e áreas inundáveis;
- limite da selva;
- área ocupada pela cidade.

Sua identidade preliminar depende da tensão entre blocos negros monumentais, rio tropical e uma selva que inexplicavelmente não os conquista.

## Limitações conscientes

- A base é esquemática, não uma pintura final.
- Os marcadores de cidades são reservas editoriais, não ícones definitivos.
- As formas costeiras e cursos secundários ainda exigem refinamento cartográfico.
- O interior de Ulthos permanece deliberadamente indefinido.
- Nenhuma hipótese especulativa deve migrar para a arte sem revisão.

## Próxima etapa recomendada

Produzir uma prancha de validação de Yeen focada apenas na bacia do Zamoyos: rio, margem, pântanos, floresta e mancha máxima das ruínas. A arquitetura vem depois.

## Verificação

```bash
npm run lint
npm run build
```
