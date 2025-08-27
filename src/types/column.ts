import type { ColumnKey } from "./keys";
import type { Ticket } from "./ticket";

export type Column = {
  name: string;
  items: Ticket[];
};

export type Columns = {
  [key in ColumnKey]: Column;
};
