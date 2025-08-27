import { useState } from "react";
import type {
  ColumnKey,
  Ticket,
  Columns,
  TicketSeverityKey,
  TicketSeverities,
  TechCompanies,
  TechCompanyKey,
} from "../types";
import { initialData } from "../data/initialData";
import { initialSeverities } from "../data/severities";
import { initialTechCompanies } from "../data/techCompanies";

export const useKanban = () => {
  const [columns, setColumns] = useState<Columns>(initialData);
  const [techCompanies] = useState<TechCompanies>(initialTechCompanies);
  const [activeColumn, setActiveColumn] = useState<ColumnKey>("createTicket");
  const [severities] = useState<TicketSeverities>(initialSeverities);
  const [draggedItem, setDraggedItem] = useState<Ticket | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [isDoneModalOpen, setIsDoneModalOpen] = useState(false);
  const [doneTicket, setDoneTicket] = useState<Ticket | null>(null);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancellingTicket, setCancellingTicket] = useState<Ticket | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updatingTicket, setUpdatingTicket] = useState<Ticket | null>(null);

  const addNewTicket = (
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
  ) => {
    const updatedColumns = { ...columns };
    updatedColumns[column].items.push({
      id: Date.now().toString(),
      ticket,
      title,
      link,
      group,
      columnKey: column,
      severityKey,
      techCompanyKey,
      impact,
      date,
      nextStatusDate,
      status: [],
      attachedTickets: [],
    });
    setColumns(updatedColumns);
  };

  const removeTicket = (columnKey: ColumnKey, ticketId: string) => {
    const updatedColumns = { ...columns };
    updatedColumns[columnKey].items = updatedColumns[columnKey].items.filter(
      (item) => item.id !== ticketId,
    );
    setColumns(updatedColumns);
  };

  const updateTicket = (ticketId: string, updatedData: Partial<Ticket>) => {
    const updatedColumns = { ...columns };
    for (const key in updatedColumns) {
      const colKey = key as ColumnKey;
      const ticketIndex = updatedColumns[colKey].items.findIndex((item) => item.id === ticketId);
      if (ticketIndex !== -1) {
        updatedColumns[colKey].items[ticketIndex] = {
          ...updatedColumns[colKey].items[ticketIndex],
          ...updatedData,
        };
        setColumns(updatedColumns);
        break;
      }
    }
  };

  const handleDragStart = (item: Ticket, columnKey: ColumnKey) => {
    setDraggedItem(item);
    setActiveColumn(columnKey);
  };

  const handleDragOver = (event: React.DragEvent, columnKey: ColumnKey) => {
    event.preventDefault();
    setActiveColumn(columnKey);
  };

  const handleDrop = (
    event: React.DragEvent,
    toColumnKey: ColumnKey,
    toIndex: number | null = null,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (!draggedItem) return;

    const fromColumnKey = draggedItem.columnKey;
    const fromIndex = columns[fromColumnKey].items.findIndex((item) => item.id === draggedItem.id);

    if (fromColumnKey === toColumnKey && fromIndex === toIndex) {
      setDraggedItem(null);
      return;
    }

    const updatedColumns = { ...columns };

    const sourceColumnItems = [...updatedColumns[fromColumnKey].items];
    const [movedItem] = sourceColumnItems.splice(fromIndex, 1);
    updatedColumns[fromColumnKey].items = sourceColumnItems;

    const destColumnItems =
      fromColumnKey === toColumnKey ? sourceColumnItems : [...updatedColumns[toColumnKey].items];

    let targetIndex = toIndex;
    if (targetIndex === null) {
      targetIndex = destColumnItems.length;
    }

    movedItem.columnKey = toColumnKey;
    destColumnItems.splice(targetIndex, 0, movedItem);
    updatedColumns[toColumnKey].items = destColumnItems;

    setColumns(updatedColumns);
    setDraggedItem(null);
  };

  const openEditModal = (ticket: Ticket) => {
    setEditingTicket(ticket);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingTicket(null);
  };

  const openDoneModal = (ticket: Ticket) => {
    setDoneTicket(ticket);
    setIsDoneModalOpen(true);
  };

  const closeDoneModal = () => {
    setIsDoneModalOpen(false);
    setDoneTicket(null);
  };

  const openCancelModal = (ticket: Ticket) => {
    setCancellingTicket(ticket);
    setIsCancelModalOpen(true);
  };

  const closeCancelModal = () => {
    setIsCancelModalOpen(false);
    setCancellingTicket(null);
  };

  const openUpdateModal = (ticket: Ticket) => {
    setUpdatingTicket(ticket);
    setIsUpdateModalOpen(true);
  };

  const closeUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setUpdatingTicket(null);
  };

  return {
    columns,
    techCompanies,
    activeColumn,
    draggedItem,
    severities,
    addNewTicket,
    removeTicket,
    updateTicket,
    handleDragStart,
    handleDragOver,
    handleDrop,
    setActiveColumn,
    isEditModalOpen,
    editingTicket,
    openEditModal,
    closeEditModal,
    isDoneModalOpen,
    doneTicket,
    openDoneModal,
    closeDoneModal,
    isCancelModalOpen,
    cancellingTicket,
    openCancelModal,
    closeCancelModal,
    isUpdateModalOpen,
    updatingTicket,
    openUpdateModal,
    closeUpdateModal,
  };
};
