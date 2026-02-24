import type { Microbe } from "@/types/microbe";

export const microbes: Microbe[] = [
  {
    id: "1",
    name: "Cutibacterium acnes",
    type: "bacteria",
    abundance: 32,
    role: "beneficial",
    description:
      "Dominant resident of sebaceous follicles. Produces propionic acid which maintains low skin pH and inhibits pathogens.",
  },
  {
    id: "2",
    name: "Staphylococcus epidermidis",
    type: "bacteria",
    abundance: 24,
    role: "beneficial",
    description:
      "Key commensal bacterium. Produces antimicrobial peptides and competes with S. aureus for colonisation sites.",
  },
  {
    id: "3",
    name: "Malassezia globosa",
    type: "fungi",
    abundance: 18,
    role: "neutral",
    description:
      "Lipid-dependent yeast found on sebaceous areas. Linked to dandruff and seborrhoeic dermatitis under certain conditions.",
  },
  {
    id: "4",
    name: "Corynebacterium tuberculostearicum",
    type: "bacteria",
    abundance: 10,
    role: "neutral",
    description:
      "Common inhabitant of moist skin sites. Generally harmless; can become opportunistic in immunocompromised hosts.",
  },
  {
    id: "5",
    name: "Staphylococcus aureus",
    type: "bacteria",
    abundance: 8,
    role: "pathogenic",
    description:
      "Opportunistic pathogen associated with atopic dermatitis and wound infections. Disrupts skin barrier function.",
  },
  {
    id: "6",
    name: "Candida albicans",
    type: "fungi",
    abundance: 6,
    role: "pathogenic",
    description:
      "Dimorphic fungus that can cause cutaneous candidiasis in warm, moist skin folds, especially in immunocompromised individuals.",
  },
  {
    id: "7",
    name: "Malassezia restricta",
    type: "fungi",
    abundance: 5,
    role: "neutral",
    description:
      "Most prevalent Malassezia species on scalp. Associated with flaking conditions; role depends on host immune status.",
  },
  {
    id: "8",
    name: "Micrococcus luteus",
    type: "bacteria",
    abundance: 3,
    role: "beneficial",
    description:
      "UV-resistant commensal that produces antioxidants. Contributes to skin microbiome stability.",
  },
  {
    id: "9",
    name: "Streptococcus pyogenes",
    type: "bacteria",
    abundance: 2,
    role: "pathogenic",
    description:
      "Group A Streptococcus responsible for impetigo and cellulitis. Rarely part of healthy skin flora.",
  },
  {
    id: "10",
    name: "Aspergillus fumigatus",
    type: "fungi",
    abundance: 1,
    role: "pathogenic",
    description:
      "Environmental mould; transient skin coloniser. Poses risk mainly for immunocompromised patients.",
  },
];
