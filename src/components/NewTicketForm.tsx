import { useState } from "react";
import type {
  ColumnKey,
  Columns,
  TicketSeverities,
  TicketSeverityKey,
  TechCompanyKey,
  TechCompanies,
} from "../types";

type NewTicketFormProps = {
  columns: Columns;
  severities: TicketSeverities;
  techCompanies: TechCompanies;
  activeColumn: ColumnKey;
  onAddNewTicket: (
    ticket: string,
    title: string,
    link: string,
    group: string,
    column: ColumnKey,
    severityKey: TicketSeverityKey,
    techCompanyKey: TechCompanyKey,
    impact: string,
    date: string,
    nextStatusDate: string,
  ) => void;
  setActiveColumn: (column: ColumnKey) => void;
};

export function NewTicketForm({
  columns,
  severities,
  techCompanies,
  activeColumn,
  onAddNewTicket,
  setActiveColumn,
}: NewTicketFormProps) {
  const [newTicket, setNewTicket] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newGroup, setNewGroup] = useState("");
  const [newImpact, setNewImpact] = useState("");
  const [newLink, setNewLink] = useState("");
  const [newSeverity, setNewSeverity] = useState<TicketSeverityKey>("low");
  const [newTechCompany, setNewTechCompany] = useState<TechCompanyKey>("b");
  const [newDate, setNewDate] = useState("");
  const [newNextStatusDate, setNewNextStatusDate] = useState("");

  const handleAddNewTicket = () => {
    if (
      newTicket.trim() === "" ||
      newTitle.trim() === "" ||
      newLink.trim() === "" ||
      newGroup.trim() === "" ||
      newDate.trim() === "" ||
      newNextStatusDate.trim() === "" ||
      newImpact.trim() === ""
    )
      return;

    const [datePart, timePart] = newDate.split("T");
    const [year, month, day] = datePart.split("-");
    const formattedDate = `${day}/${month}/${year.slice(-2)} ${timePart}`;

    const [nextStatusDatePart, nextStatusTimePart] = newNextStatusDate.split("T");
    const [nextStatusYear, nextStatusMonth, nextStatusDay] = nextStatusDatePart.split("-");
    const formattedNextStatusDate = `${nextStatusDay}/${nextStatusMonth}/${nextStatusYear.slice(-2)} ${nextStatusTimePart}`;

    onAddNewTicket(
      newTicket,
      newTitle,
      newLink,
      newGroup,
      activeColumn,
      newSeverity,
      newTechCompany,
      newImpact,
      formattedDate,
      formattedNextStatusDate,
    );
    setNewTicket("");
    setNewTitle("");
    setNewGroup("");
    setNewImpact("");
    setNewLink("");
    setNewTechCompany("b");
    setNewDate("");
    setNewNextStatusDate("");
  };

  return (
    <div className="flex w-full max-w-lg shadow-lg rounded-lg overflow-hidden flex-col bg-zinc-800 p-3">
      <div className="p-2">
        <div className="flex gap-2">
          <div className="w-3/5">
            <label className="text-white mb-1 block">ID do Ticket</label>
            <input
              type="text"
              value={newTicket}
              onChange={(e) => setNewTicket(e.target.value)}
              placeholder="ID do Ticket"
              className="w-full p-2 bg-zinc-700 text-white rounded h-10"
              onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
            />
          </div>
          <div className="w-2/5">
            <label className="text-white mb-1 block">Coluna</label>
            <select
              value={activeColumn}
              onChange={(e) => setActiveColumn(e.target.value as ColumnKey)}
              className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            >
              {Object.keys(columns).map((key) => (
                <option key={key} value={key}>
                  {columns[key as ColumnKey].name}
                </option>
              ))}
            </select>
          </div>
          <div className="w-1/5">
            <label className="text-white mb-1 block">Operação</label>
            <select
              value={newTechCompany}
              onChange={(e) => setNewTechCompany(e.target.value as TechCompanyKey)}
              className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            >
              {Object.keys(techCompanies).map((key) => (
                <option key={key} value={key}>
                  {techCompanies[key as TechCompanyKey].name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-2 mt-2">
          <div className="w-2/3">
            <label className="text-white mb-1 block">Título</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Adicione o título do chamado..."
              className="w-full p-2 bg-zinc-700 text-white rounded h-10"
              onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
            />
          </div>
          <div className="w-1/3">
            <label className="text-white mb-1 block">Severidade</label>
            <select
              value={newSeverity}
              onChange={(e) => setNewSeverity(e.target.value as TicketSeverityKey)}
              className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            >
              {Object.keys(severities).map((key) => (
                <option key={key} value={key}>
                  {severities[key as TicketSeverityKey].label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-2">
          <label className="text-white mb-1 block">Link</label>
          <input
            type="text"
            value={newLink}
            onChange={(e) => setNewLink(e.target.value)}
            placeholder="Adicione o link do chamado..."
            className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
          />
        </div>
        <div className="mt-2">
          <label className="text-white mb-1 block">Impacto</label>
          <input
            type="text"
            value={newImpact}
            onChange={(e) => setNewImpact(e.target.value)}
            placeholder="Adicionar impacto..."
            className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
          />
        </div>
        <div className="mt-2">
          <label className="text-white mb-1 block">Cliente Impactado</label>
          <input
            type="text"
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value)}
            placeholder="Adicionar cliente impactado..."
            className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
          />
        </div>
        <div className="mt-2">
          <label className="text-white mb-1 block">Data de Início</label>
          <input
            type="datetime-local"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
          />
        </div>
        <div className="mt-2 pb-8">
          <label className="text-white mb-1 block">Próximo Status</label>
          <input
            type="datetime-local"
            value={newNextStatusDate}
            onChange={(e) => setNewNextStatusDate(e.target.value)}
            className="w-full p-2 bg-zinc-700 text-white rounded h-10"
            onKeyDown={(e) => e.key === "Enter" && handleAddNewTicket()}
          />
        </div>
      </div>
      <button
        onClick={handleAddNewTicket}
        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-500 text-white font-medium hover:from-purple-500 hover:to-violet-400 transition-all duration-200 cursor-pointer rounded-md"
      >
        Adicionar Chamado
      </button>
    </div>
  );
}
