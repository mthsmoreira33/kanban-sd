import type { Ticket, ColumnKey, TicketSeverities } from "../types";

type TicketCardProps = {
  item: Ticket;
  columnKey: ColumnKey;
  severities: TicketSeverities;
  onDragStart: (item: Ticket, columnKey: ColumnKey) => void;
  onDrop: (event: React.DragEvent, toColumnKey: ColumnKey, toIndex: number | null) => void;
  removeTicket: (columnKey: ColumnKey, ticketId: string) => void;
  openEditModal: (ticket: Ticket) => void;
  openDoneModal: (ticket: Ticket) => void;
  openCancelModal: (ticket: Ticket) => void;
  openUpdateModal: (ticket: Ticket) => void;
};

export function TicketCard({
  item,
  columnKey,
  severities,
  onDragStart,
  onDrop,
  removeTicket,
  openEditModal,
  openDoneModal,
  openCancelModal,
  openUpdateModal,
}: TicketCardProps) {
  return (
    <div
      className="p-4 mb-3 bg-zinc-700 text-white rounded-lg shadow-md cursor-move flex items-center justify-between transform transition-all duration-200 hover:scale-105 hover:shadow-lg"
      draggable
      onDragStart={() => onDragStart(item, columnKey)}
      onDrop={(e) => {
        const target = e.currentTarget.closest("[data-index]");
        const index = target ? parseInt(target.getAttribute("data-index") || "0", 10) : null;
        onDrop(e, columnKey, index);
      }}
      onDragOver={(e) => e.preventDefault()}
      data-index={item.id}
    >
      <div className="flex flex-col items-start">
        <span className="font-bold text-lg">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            onMouseDown={(e) => e.stopPropagation()}
          >
            {item.ticket}
          </a>
        </span>
        <span className="text-md">{item.title}</span>
        <div className="flex gap-2 mt-2 items-center">
          <span className="text-xs bg-zinc-600 px-1 py-1 rounded-full">{item.group}</span>
          <span
            className="text-xs px-2 py-1 rounded-full"
            style={{ backgroundColor: severities[item.severityKey].color }}
          >
            {severities[item.severityKey].label}
          </span>
          <span className="text-xs text-gray-400">{item.date}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {columnKey === "validateTicket" && (
          <>
            <button onClick={() => openDoneModal(item)} className="text-md cursor-pointer">
              &#9989;
            </button>
            <button onClick={() => openCancelModal(item)} className="text-md cursor-pointer">
              &#128683;
            </button>
          </>
        )}
        {columnKey === "sendNotice" && (
          <button onClick={() => openUpdateModal(item)} className="text-md cursor-pointer">
            +
          </button>
        )}
        <button onClick={() => removeTicket(columnKey, item.id)} className="text-md cursor-pointer">
          &#10060;
        </button>
        <button onClick={() => openEditModal(item)} className="text-md cursor-pointer">
          &#9998;
        </button>
      </div>
    </div>
  );
}
