import type { Column, ColumnKey, Ticket, TicketSeverities } from "../types";
import { TicketCard } from "./TicketCard";

type KanbanColumnProps = {
  column: Column;
  columnKey: ColumnKey;
  severities: TicketSeverities;
  columnStyles: {
    header: { "bg-gradient-to-b": string };
    border: string;
  };
  handleDragOver: (event: React.DragEvent, columnKey: ColumnKey) => void;
  handleDrop: (event: React.DragEvent, toColumnKey: ColumnKey, toIndex?: number | null) => void;
  handleDragStart: (item: Ticket, columnKey: ColumnKey) => void;
  removeTicket: (columnKey: ColumnKey, ticketId: string) => void;
  openEditModal: (ticket: Ticket) => void;
  openDoneModal: (ticket: Ticket) => void;
  openCancelModal: (ticket: Ticket) => void;
  openUpdateModal: (ticket: Ticket) => void;
};

export function KanbanColumn({
  column,
  columnKey,
  severities,
  columnStyles,
  handleDragOver,
  handleDrop,
  handleDragStart,
  removeTicket,
  openEditModal,
  openDoneModal,
  openCancelModal,
  openUpdateModal,
}: KanbanColumnProps) {
  return (
    <div
      className={`flex-shrink-0 w-80 bg-zinc-800 rounded-lg shadow-xl ${columnStyles.border}`}
      onDragOver={(e) => handleDragOver(e, columnKey)}
      onDrop={(e) => handleDrop(e, columnKey)}
    >
      <div
        className={`p-4 text-white font-bold text-xl rounded-t-md ${Object.entries(
          columnStyles.header,
        )
          .map(([k, v]) => `${k} ${v}`)
          .join(" ")}`}
      >
        {column.name}
        <span className="ml-2 px-2 py-1 bg-zinc-800 bg-opacity-30 rounded-full text-sm">
          {column.items.length}
        </span>
      </div>
      <div className="p-3 min-h-64">
        {column.items.length === 0 ? (
          <div className="text-center py-10 text-zinc-500 italic text-sm">
            Arraste Tickets Para Cá
          </div>
        ) : (
          column.items.map((item, index) => (
            <TicketCard
              key={item.id}
              item={item}
              columnKey={columnKey}
              severities={severities}
              onDragStart={handleDragStart}
              onDrop={(e, toColumnKey) => handleDrop(e, toColumnKey, index)}
              removeTicket={removeTicket}
              openEditModal={openEditModal}
              openDoneModal={openDoneModal}
              openCancelModal={openCancelModal}
              openUpdateModal={openUpdateModal}
            />
          ))
        )}
      </div>
    </div>
  );
}
