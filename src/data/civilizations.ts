export type Civilization = {
  id: string;
  name: string;
  emotionalKey: string;
  visualQuestions: string[];
  activeInEasternAtlas: boolean;
};

export const civilizations: Civilization[] = [
  { id: "westeros", name: "Westeros", emotionalKey: "memória, linhagem e conflito", visualQuestions: [], activeInEasternAtlas: false },
  { id: "free-cities", name: "Cidades Livres", emotionalKey: "comércio, rivalidade e heranças fragmentadas", visualQuestions: [], activeInEasternAtlas: false },
  { id: "ghiscari", name: "Ghiscari", emotionalKey: "império, escravidão e permanência monumental", visualQuestions: [], activeInEasternAtlas: false },
  { id: "dothraki", name: "Dothraki", emotionalKey: "movimento, horizonte e ausência de fronteiras", visualQuestions: [], activeInEasternAtlas: false },
  { id: "yi-ti", name: "Yi Ti", emotionalKey: "antiguidade, ordem e monumentalidade", visualQuestions: ["Como a longa continuidade imperial marca estradas e cidades?"], activeInEasternAtlas: true },
  { id: "jogos-nhai", name: "Jogos Nhai", emotionalKey: "vastidão, vento e mobilidade", visualQuestions: ["Como representar uma cultura sem reduzi-la a assentamentos fixos?"], activeInEasternAtlas: true },
  { id: "mossovy", name: "Mossovy", emotionalKey: "distância, frio e floresta", visualQuestions: ["Que recursos sustentariam comunidades no limite da taiga?"], activeInEasternAtlas: true },
  { id: "thousand-islands", name: "Thousand Islands", emotionalKey: "isolamento, aspereza e desconfiança", visualQuestions: ["Como o mar hostil condiciona toda construção?"], activeInEasternAtlas: true },
  { id: "asshai", name: "Asshai", emotionalKey: "silêncio, vazio e inquietação", visualQuestions: ["Como mostrar escala desumana sem transformar mistério em espetáculo?"], activeInEasternAtlas: true },
  { id: "shadow-lands", name: "Shadow Lands", emotionalKey: "interdição, sombra e profundidade", visualQuestions: ["O que deve permanecer invisível?"], activeInEasternAtlas: true },
  { id: "sothoryos", name: "Sothoryos", emotionalKey: "exuberância, calor e hostilidade", visualQuestions: ["Como diferenciar seus ecossistemas sem homogeneizar a selva?"], activeInEasternAtlas: true },
  { id: "ulthos", name: "Ulthos", emotionalKey: "ausência, névoa e dúvida", visualQuestions: ["Quanto da costa pode ser mostrado sem declarar o interior?"], activeInEasternAtlas: true },
  { id: "lost-regions", name: "Regiões Perdidas", emotionalKey: "vestígio, silêncio e descoberta", visualQuestions: ["Que sinais sugerem presença sem fornecer respostas?"], activeInEasternAtlas: true },
];
