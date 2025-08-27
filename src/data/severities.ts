import type { TicketSeverities } from "../types";

export const initialSeverities: TicketSeverities = {
  low: {
    key: "low",
    label: "Baixa",
    color: "green",
  },
  medium: {
    key: "medium",
    label: "Média",
    color: "blue",
  },
  high: {
    key: "high",
    label: "Alta",
    color: "orange",
  },
  critical: {
    key: "critical",
    label: "Crítica",
    color: "red",
  },
};
