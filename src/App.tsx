import type { ColumnKey } from "./types";
import { NewTicketForm } from "./components/NewTicketForm";
import { KanbanColumn } from "./components/KanbanColumn";
import { useKanban } from "./hooks/useKanban";
import { EditTicketModal } from "./components/EditTicketModal";
import { DoneTicketModal } from "./components/DoneTicketModal";
import { CancelTicketModal } from "./components/CancelTicketModal";
import { UpdateTicketModal } from "./components/UpdateTicketModal";
import { columnStyles } from "./constants/styles";

function App() {
  const {
    columns,
    techCompanies,
    activeColumn,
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
    severities,
  } = useKanban();

  return (
    <div className="p-6 w-full h-screen bg-gradient-to-b from-zinc-900 to-zinc-800 flex flex-col items-center">
      <h1 className="text-6xl font-bold mb-30 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-cyan-400 to-violet-500 mt-8">
        Kanban Service Desk
      </h1>
      <div className="grid grid-cols-3 w-full">
        <div className="col-span-1 pl-20">
          <NewTicketForm
            columns={columns}
            severities={severities}
            techCompanies={techCompanies}
            activeColumn={activeColumn}
            onAddNewTicket={addNewTicket}
            setActiveColumn={setActiveColumn}
          />
        </div>
        <div className="col-span-2 overflow-auto scrollbar-hide pb-6 ml-30">
          <div className="flex gap-8">
            {Object.keys(columns).map((columnKey) => (
              <KanbanColumn
                key={columnKey}
                column={columns[columnKey as ColumnKey]}
                columnKey={columnKey as ColumnKey}
                severities={severities}
                columnStyles={columnStyles[columnKey as ColumnKey]}
                handleDragOver={handleDragOver}
                handleDrop={handleDrop}
                handleDragStart={handleDragStart}
                removeTicket={removeTicket}
                openEditModal={openEditModal}
                openDoneModal={openDoneModal}
                openCancelModal={openCancelModal}
                openUpdateModal={openUpdateModal}
              />
            ))}
          </div>
        </div>
      </div>
      <EditTicketModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        ticket={editingTicket}
        onUpdate={updateTicket}
      />
      <DoneTicketModal
        isOpen={isDoneModalOpen}
        onClose={closeDoneModal}
        ticket={doneTicket}
        severities={severities}
        techCompanies={techCompanies}
      />
      <CancelTicketModal
        isOpen={isCancelModalOpen}
        onClose={closeCancelModal}
        ticket={cancellingTicket}
        severities={severities}
        techCompanies={techCompanies}
      />
      <UpdateTicketModal
        isOpen={isUpdateModalOpen}
        onClose={closeUpdateModal}
        ticket={updatingTicket}
        severities={severities}
        techCompanies={techCompanies}
        onUpdate={updateTicket}
      />
    </div>
  );
}

export default App;
