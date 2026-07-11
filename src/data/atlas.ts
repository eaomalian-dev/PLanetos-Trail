export type FidelityLevel = 1 | 2 | 3 | 4;

export type Evidence = {
  canonical: string[];
  inferred: string[];
  speculative: string[];
};

export type AtlasSite = {
  id: string;
  name: string;
  kind: "city" | "ruin" | "region";
  x: number;
  y: number;
  fidelity: FidelityLevel;
  status: "reserved" | "prototype";
  evidence: Evidence;
};

export const fidelityLabels: Record<FidelityLevel, string> = {
  1: "altamente documentado",
  2: "parcialmente conhecido",
  3: "pouco conhecido",
  4: "quase desconhecido",
};

export const atlasSites: AtlasSite[] = [
  {
    id: "yi-ti", name: "Yi Ti", kind: "region", x: 30, y: 42, fidelity: 2, status: "reserved",
    evidence: {
      canonical: ["Civilização imperial do extremo leste de Essos", "Os Jogos Nhai vivem ao norte"],
      inferred: ["Bacias agrícolas associadas aos grandes rios e centros urbanos"],
      speculative: ["Traçado local de canais e estradas ainda será estudado"],
    },
  },
  {
    id: "jogos-nhai", name: "Jogos Nhai", kind: "region", x: 27, y: 20, fidelity: 2, status: "reserved",
    evidence: { canonical: ["Planícies ventosas e colinas ao norte de Yi Ti"], inferred: ["Cursos d’água sazonais"], speculative: [] },
  },
  {
    id: "mossovy", name: "Mossovy", kind: "region", x: 59, y: 18, fidelity: 2, status: "reserved",
    evidence: { canonical: ["A sudeste das Thousand Islands e ao norte do Grey Waste"], inferred: ["Floresta fria e transição subártica"], speculative: [] },
  },
  {
    id: "thousand-islands", name: "Thousand Islands", kind: "region", x: 49, y: 7.5, fidelity: 2, status: "reserved",
    evidence: { canonical: ["Arquipélago rochoso e varrido pelo vento no Shivering Sea", "Possui menos de trezentas ilhas"], inferred: [], speculative: [] },
  },
  {
    id: "kdath", name: "K’Dath", kind: "city", x: 66, y: 34, fidelity: 3, status: "reserved",
    evidence: { canonical: ["Cidade a sudoeste do Grey Waste"], inferred: ["Relação com terras frias e áridas"], speculative: ["Arquitetura será definida em estudo próprio" ] },
  },
  {
    id: "carcosa", name: "Carcosa", kind: "city", x: 84, y: 27, fidelity: 3, status: "reserved",
    evidence: { canonical: ["Governada por um senhor feiticeiro que reivindica ser o 69º Imperador Amarelo"], inferred: ["Isolamento em uma bacia oriental"], speculative: ["Forma urbana e arquitetura ainda não definidas"] },
  },
  {
    id: "stygai", name: "Stygai", kind: "ruin", x: 89, y: 48, fidelity: 4, status: "reserved",
    evidence: { canonical: ["Cidade-cadáver no Vale das Sombras", "Fica no rio Ash, a nordeste de Asshai", "Recebe luz solar por pouco tempo ao meio-dia"], inferred: [], speculative: ["A forma construída permanecerá oculta nesta etapa"] },
  },
  {
    id: "asshai", name: "Asshai", kind: "city", x: 91, y: 60, fidelity: 2, status: "reserved",
    evidence: { canonical: ["Estende-se por léguas nas duas margens da foz do Ash", "Pedra negra, cidade vasta e pouco povoada"], inferred: [], speculative: [] },
  },
  {
    id: "yeen", name: "Yeen", kind: "ruin", x: 25, y: 77, fidelity: 3, status: "prototype",
    evidence: { canonical: ["Ruína antiquíssima no Zamoyos", "Blocos negros enormes sem juntas", "A selva mal a invade"], inferred: ["Zona úmida e fluvial determina acesso e ocupação"], speculative: ["Organização interna será testada no primeiro protótipo urbano"] },
  },
  {
    id: "zamettar", name: "Zamettar", kind: "ruin", x: 39, y: 86, fidelity: 3, status: "reserved",
    evidence: { canonical: ["Cidade murada ghiscari na foz do Zamoyos", "Abandonada há cerca de mil anos"], inferred: ["Ambiente deltaico e costeiro"], speculative: [] },
  },
];
