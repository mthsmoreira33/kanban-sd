import { useState, useEffect } from "react";
import type { AttachedTicket, TechCompanies, Ticket, TicketSeverities } from "../types";

type UpdateTicketModalProps = {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket | null;
  severities: TicketSeverities;
  techCompanies: TechCompanies;
  onUpdate: (ticketId: string, updatedData: Partial<Ticket>) => void;
};

export function UpdateTicketModal({
  isOpen,
  onClose,
  ticket,
  severities,
  techCompanies,
  onUpdate,
}: UpdateTicketModalProps) {
  const [newStatus, setNewStatus] = useState("");
  const [statuses, setStatuses] = useState<string[]>([]);
  const [isCopied, setIsCopied] = useState(false);
  const [attachedTickets, setAttachedTickets] = useState<AttachedTicket[]>([]);
  const [newAttachedTicketKey, setNewAttachedTicketKey] = useState("");
  const [newAttachedTicketValue, setNewAttachedTicketValue] = useState("");

  useEffect(() => {
    if (ticket) {
      setStatuses(ticket.status || []);
      setAttachedTickets(ticket.attachedTickets || []);
    }
  }, [ticket]);

  if (!isOpen || !ticket) {
    return null;
  }

  const handleAddStatus = () => {
    if (newStatus.trim() === "") return;
    const updatedStatus = [...statuses, newStatus];
    setStatuses(updatedStatus);
    onUpdate(ticket.id, { status: updatedStatus });
    setNewStatus("");
  };

  const handleAddAttachedTicket = () => {
    if (newAttachedTicketKey.trim() === "" || newAttachedTicketValue.trim() === "") return;
    const newAttachedTicket = { key: newAttachedTicketKey, value: newAttachedTicketValue };
    const updatedAttachedTickets = [...attachedTickets, newAttachedTicket];
    setAttachedTickets(updatedAttachedTickets);
    onUpdate(ticket.id, { attachedTickets: updatedAttachedTickets });
    setNewAttachedTicketKey("");
    setNewAttachedTicketValue("");
  };

  const [datePart, timePart] = ticket.date.split(" ");
  const [day, month, year] = datePart.split("/").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const ticketDate = new Date(2000 + year, month - 1, day, hour, minute);

  const formattedTicketDate = `${String(ticketDate.getDate()).padStart(2, "0")}/${String(
    ticketDate.getMonth() + 1,
  ).padStart(2, "0")}/${ticketDate.getFullYear()} - ${String(ticketDate.getHours()).padStart(
    2,
    "0",
  )}h${String(ticketDate.getMinutes()).padStart(2, "0")}min`;

  let formattedNextStatusDate = ticket.nextStatusDate;
  if (ticket.nextStatusDate && ticket.nextStatusDate.includes(" ")) {
    const [nextDatePart, nextTimePart] = ticket.nextStatusDate.split(" ");
    const [nextDay, nextMonth, nextYear] = nextDatePart.split("/").map(Number);
    const [nextHour, nextMinute] = nextTimePart.split(":").map(Number);
    const nextStatusDateObj = new Date(2000 + nextYear, nextMonth - 1, nextDay, nextHour, nextMinute);

    formattedNextStatusDate = `${String(nextStatusDateObj.getDate()).padStart(2, "0")}/${String(
      nextStatusDateObj.getMonth() + 1,
    ).padStart(2, "0")}/${nextStatusDateObj.getFullYear()} - ${String(nextStatusDateObj.getHours()).padStart(
      2,
      "0",
    )}h${String(nextStatusDateObj.getMinutes()).padStart(2, "0")}min`;
  }

  const attachedTicketsContent = 
    attachedTickets && attachedTickets.length > 0
      ? `${attachedTickets.map((t) => `📌 *${t.key}:* ${t.value}`).join("\n")}`
      : "";

  const modalContent = `🗣️ *SD - INCIDENTE ATIVO*\n\n📌 *ID:* ${ticket.ticket}${attachedTicketsContent && attachedTicketsContent.length > 0
      ? `\n${attachedTicketsContent}`
      : ""}
⚡ *Prioridade:* ${severities[ticket.severityKey].label}
🕒 *Início:* ${formattedTicketDate}
👨‍💻 *Solucionador:* Operações ${techCompanies[ticket.techCompanyKey].name}
📝 *Descrição:* ${ticket.title}
🎯 *Impacto:* ${ticket.impact}
⭐ *Cliente impactado:* ${ticket.group}
🕒 *Próximo Status:* ${formattedNextStatusDate}
${statuses.map((s, i) => `🔄 *Status ${i + 1}:* ${s}`).join("\n")}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(modalContent);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleClose = () => {
    setNewAttachedTicketKey("");
    setNewAttachedTicketValue("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={handleClose}
    >
      <div
        className="bg-zinc-800 p-6 rounded-lg shadow-lg w-1/3"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4 text-white">Atualizar Status do Ticket</h2>
        <textarea
          className="w-full h-70 bg-zinc-700 text-white p-2 rounded resize-none"
          readOnly
          value={modalContent}
        />
        <div className="mt-4">
          <input
            type="text"
            value={newAttachedTicketKey}
            onChange={(e) => setNewAttachedTicketKey(e.target.value)}
            placeholder="Chave do ticket anexado"
            className="w-full p-2 bg-zinc-700 text-white rounded mb-2"
          />
          <input
            type="text"
            value={newAttachedTicketValue}
            onChange={(e) => setNewAttachedTicketValue(e.target.value)}
            placeholder="Valor do ticket anexado"
            className="w-full p-2 bg-zinc-700 text-white rounded"
          />
          <button
            onClick={handleAddAttachedTicket}
            className="w-full mt-2 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Adicionar Ticket Anexado
          </button>
        </div>
        <div className="mt-4">
          <input
            type="text"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            placeholder="Adicionar novo status"
            className="w-full p-2 bg-zinc-700 text-white rounded"
          />
          <button
            onClick={handleAddStatus}
            className="w-full mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Adicionar Status
          </button>
        </div>
        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={handleCopy}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {isCopied ? "Copiado!" : "Copiar"}
          </button>
          <button
            onClick={handleClose}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}