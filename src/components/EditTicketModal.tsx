import { useEffect, useState } from "react";
import type { Ticket } from "../types";

type EditTicketModalProps = {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket | null;
  onUpdate: (ticketId: string, updatedData: Partial<Ticket>) => void;
};

export function EditTicketModal({ isOpen, onClose, ticket, onUpdate }: EditTicketModalProps) {
  const [title, setTitle] = useState("");
  const [ticketDisplayId, setTicketDisplayId] = useState("");
  const [group, setGroup] = useState("");

  useEffect(() => {
    if (ticket) {
      setTitle(ticket.title);
      setTicketDisplayId(ticket.ticket);
      setGroup(ticket.group);
    }
  }, [ticket]);

  const handleUpdate = () => {
    if (!ticket) return;
    if (title.trim() && ticketDisplayId.trim()) {
      onUpdate(ticket.id, { title, ticket: ticketDisplayId, group });
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleUpdate();
    }
  };

  if (!isOpen || !ticket) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-zinc-800 p-6 rounded-lg shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Editar Chamado #{ticket.ticket}</h2>
        <div className="mb-4">
          <label htmlFor="ticketId" className="block text-sm font-medium text-zinc-300 mb-1 mt-4">
            ID do Chamado
          </label>
          <input
            id="ticketId"
            type="text"
            value={ticketDisplayId}
            onChange={(e) => setTicketDisplayId(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-2 bg-zinc-700 text-white rounded"
          />
          <label htmlFor="title" className="block text-sm font-medium text-zinc-300 mb-1">
            Título
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-2 bg-zinc-700 text-white rounded"
            autoFocus
          />
          <label htmlFor="group" className="block text-sm font-medium text-zinc-300 mb-1 mt-4">
            Operação
          </label>
          <input
            id="group"
            type="text"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-2 bg-zinc-700 text-white rounded"
          />
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-600 text-white rounded hover:bg-zinc-500 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-500 transition-colors"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
