import type { ColumnKey, TicketSeverityKey, TechCompanyKey } from "./keys";

export type AttachedTicket = {
  key: string;
  value: string;
};

export type Ticket = {
  id: string;
  ticket: string;
  title: string;
  group: string;
  severityKey: TicketSeverityKey;
  techCompanyKey: TechCompanyKey;
  link: string;
  impact: string;
  date: string;
  nextStatusDate: string;
  columnKey: ColumnKey;
  status: string[];
  attachedTickets: AttachedTicket[];
};
