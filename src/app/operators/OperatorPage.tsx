import { PlusCircle } from "lucide-react";
import OperatorTable from "../../components/app/operator/OperatorTable";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import ConfirmAlert from "../../components/ui/ConfirmAlert";
import { useState } from "react";
import CreateOperatorForm from "../../components/app/operator/CreateOperatorForm";
import { useDeleteOperator } from "../../hook/api/useOperator";
import type { IOperator } from "../../types/operator";

const OperatorPage = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [editData, setEditData] = useState<IOperator | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { mutateAsync: deleteOperator, isPending: deletePending } = useDeleteOperator()

  async function handleDeleteConfirm() {
    if (!deleteId) return
    try {
      await deleteOperator(deleteId)
    } catch {
      // the hook already shows an error message
    } finally {
      setDeleteId(null)
    }
  }

  function handleEdit(operator: IOperator) {
    setEditData(operator)
    setModalOpen(true)
  }

  function handleModalClose() {
    setModalOpen(false)
    setEditData(null)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-ink">Operators</h1>
          <p className="mt-1 text-mute">The coach companies whose seats you sell.</p>
        </div>
        <Button onClick={() => { setEditData(null); setModalOpen(true) }}>
          <PlusCircle size={18} /> Add operator
        </Button>
      </div>

      <OperatorTable onDelete={setDeleteId} onEdit={handleEdit} />

      <Modal
        size="lg"
        open={modalOpen}
        onClose={handleModalClose}
        title={editData ? 'Edit operator' : 'Add operator'}
      >
        {modalOpen && (
          <CreateOperatorForm key={editData?._id ?? 'new'} onSuccess={handleModalClose} editData={editData} />
        )}
      </Modal>

      <ConfirmAlert
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete operator"
        loading={deletePending}
        description="Delete this operator? An operator that still has trips cannot be deleted."
      />
    </div>
  );
};

export default OperatorPage;
