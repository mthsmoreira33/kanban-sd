import type { TicketSeverityKey } from "./keys";

export type TicketSeverity = {
  key: TicketSeverityKey;
  label: string;
  color: string;
};

export type TicketSeverities = {
  [key in TicketSeverityKey]: TicketSeverity;
};
