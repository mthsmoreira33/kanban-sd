import { useState } from "react";
import type { TechCompanies, Ticket, TicketSeverities } from "../types";

type DoneTicketModalProps = {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket | null;
  severities: TicketSeverities;
  techCompanies: TechCompanies;
};

export function DoneTicketModal({
  isOpen,
  onClose,
  ticket,
  severities,
  techCompanies,
}: DoneTicketModalProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [action, setAction] = useState("");

  if (!isOpen || !ticket) {
    return null;
  }

  const resolutionDate = new Date();
  const [datePart, timePart] = ticket.date.split(" ");
  const [day, month, year] = datePart.split("/").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const ticketDate = new Date(2000 + year, month - 1, day, hour, minute);

  const timeDiff = Math.abs(resolutionDate.getTime() - ticketDate.getTime());
  const hours = Math.floor(timeDiff / 3600000);
  const minutes = Math.floor((timeDiff % 3600000) / 60000);

  const formattedTimeDiff = `${String(hours).padStart(2, "0")}h${String(minutes).padStart(
    2,
    "0",
  )}min`;

  const formattedTicketDate = `${String(ticketDate.getDate()).padStart(2, "0")}/${String(
    ticketDate.getMonth() + 1,
  ).padStart(2, "0")}/${ticketDate.getFullYear()} - ${String(ticketDate.getHours()).padStart(
    2,
    "0",
  )}h${String(ticketDate.getMinutes()).padStart(2, "0")}min`;

  const formattedResolutionDate = `${String(resolutionDate.getDate()).padStart(
    2,
    "0",
  )}/${String(resolutionDate.getMonth() + 1).padStart(2, "0")}/${resolutionDate.getFullYear()} - ${String(
    resolutionDate.getHours(),
  ).padStart(2, "0")}h${String(resolutionDate.getMinutes()).padStart(2, "0")}min`;

  const attachedTicketsContent =
    ticket.attachedTickets && ticket.attachedTickets.length > 0
      ? `${ticket.attachedTickets.map((t) => `📌 *${t.key}:* ${t.value}`).join("\n")}`
      : "";

  const statusContent =
    ticket.status && ticket.status.length > 0
      ? `${ticket.status.map((s, i) => `🔄 *Status ${i + 1}:* ${s}`).join("\n")}`
      : "";

  const baseModalContent = `🗣️ *SD - NORMALIZADO ✅*

📌 *ID:* ${ticket.ticket}${attachedTicketsContent && attachedTicketsContent.length > 0
      ? `\n${attachedTicketsContent}`
      : ""}
⚡ *Prioridade:* ${severities[ticket.severityKey].label}
🕒 *Início:* ${formattedTicketDate}
👨‍💻 *Solucionador:* Operacoes ${techCompanies[ticket.techCompanyKey].name}
📝 *Descricao:* ${ticket.title}
🎯 *Impacto:* ${ticket.impact}
${statusContent}`;

  const modalContent =
    ticket.techCompanyKey === "c"
      ? `${baseModalContent}\n🛠️ *Acao:* ${action}\n🕒 *Data/Hora da Resolucao:* ${formattedResolutionDate}\n⌛ *Tempo de impacto:* ${formattedTimeDiff}`
      : `${baseModalContent}\n🕒 *Data/Hora da Resolução:* ${formattedResolutionDate}\n⌛ *Tempo de impacto:* ${formattedTimeDiff}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(modalContent);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleClose = () => {
    setAction("");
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
        <h2 className="text-xl font-bold mb-4 text-white">Comunicado de Normalizado</h2>
        <textarea
          className="w-full h-70 bg-zinc-700 text-white p-2 rounded resize-none"
          readOnly
          value={modalContent}
        />
        {ticket.techCompanyKey === "c" && (
          <input
            type="text"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            placeholder="Ação"
            className="w-full mt-2 p-2 bg-zinc-700 text-white rounded"
          />
        )}
        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={handleCopy}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleClose}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
