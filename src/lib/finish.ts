import {
  findFinish,
  hardwareFinishes,
  type Finish,
  type Hardware,
} from "@/data/content";

export type KitchenFinish = {
  fronts: Finish;
  worktop: Finish;
  hardware: Hardware;
  gloss: boolean;
};

const reqFinish = (id: string): Finish => {
  const found = findFinish(id);
  if (!found) throw new Error(`Missing finish: ${id}`);
  return found;
};

const hw = (id: string) => hardwareFinishes.find((h) => h.id === id)!;

export const finishPresets: { name: string; pick: KitchenFinish }[] = [
  {
    name: "Raspberry gloss",
    pick: {
      fronts: reqFinish("ral-3027"),
      worktop: reqFinish("statuario"),
      hardware: hw("hw-steel"),
      gloss: true,
    },
  },
  {
    name: "Graphite & travertine",
    pick: {
      fronts: reqFinish("ral-7024"),
      worktop: reqFinish("travertine"),
      hardware: hw("hw-champagne"),
      gloss: false,
    },
  },
  {
    name: "Ivory & concrete",
    pick: {
      fronts: reqFinish("ral-1015"),
      worktop: reqFinish("ivory-concrete"),
      hardware: hw("hw-black"),
      gloss: false,
    },
  },
  {
    name: "All steel",
    pick: {
      fronts: reqFinish("brushed-steel"),
      worktop: reqFinish("nero-marquina"),
      hardware: hw("hw-steel"),
      gloss: false,
    },
  },
];

export const defaultFinish: KitchenFinish = finishPresets[1].pick;

export function formatFrontDescription(pick: KitchenFinish) {
  const parts = [
    pick.fronts.code ? `${pick.fronts.name} (${pick.fronts.code})` : pick.fronts.name,
    pick.fronts.family,
    pick.fronts.kind === "colour" ? (pick.gloss ? "High gloss" : "Matt") : null,
  ].filter(Boolean);
  return parts.join(" · ");
}

export function formatFinishLines(pick: KitchenFinish) {
  return [
    { label: "Cabinet fronts", value: formatFrontDescription(pick) },
    {
      label: "Worktop & backsplash",
      value: `${pick.worktop.name} · ${pick.worktop.family}`,
    },
    { label: "Handles", value: pick.hardware.name },
  ];
}

export function formatFinishBlock(pick: KitchenFinish) {
  return formatFinishLines(pick)
    .map((line) => `- ${line.label}: ${line.value}`)
    .join("\n");
}

export function buildFinishWhatsappMessage(pick: KitchenFinish, studioCity?: string) {
  const intro = studioCity
    ? `Hello Sahyadri Steel Studio, I would like to enquire about a stainless-steel kitchen with your ${studioCity} studio using these finishes:`
    : "Hello Sahyadri Steel Studio, I would like to enquire about a stainless-steel kitchen with these finishes:";
  return `${intro}\n\n${formatFinishBlock(pick)}`;
}
