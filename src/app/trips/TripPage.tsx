import { PlusCircle } from "lucide-react";
import { useState } from "react";
import TripTable from "../../components/app/trip/TripTable";
import CreateTripForm from "../../components/app/trip/CreateTripForm";
import Button from "../../components/ui/Button";
import ConfirmAlert from "../../components/ui/ConfirmAlert";
import Modal from "../../components/ui/Modal";
import { useDeleteTrip } from "../../hook/api/useTrip";
import type { ITrip } from "../../types/trip";

const TripPage = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [editData, setEditData] = useState<ITrip | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { mutateAsync: deleteTrip, isPending: deletePending } = useDeleteTrip()

  async function handleDeleteConfirm() {
    if (!deleteId) return
    try {
      await deleteTrip(deleteId)
    } catch {
      // the hook already shows an error message
    } finally {
      setDeleteId(null)
    }
  }

  function handleCreate() {
    setEditData(null)
    setModalOpen(true)
  }

  function handleEdit(trip: ITrip) {
    setEditData(trip)
    setModalOpen(true)
  }

  function handleModalClose() {
    setModalOpen(false)
    setEditData(null)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Trips</h1>
          <p className="mt-1 text-mute">Each row is one departure of one coach.</p>
        </div>
        <Button onClick={handleCreate}>
          <PlusCircle size={18} /> Add trip
        </Button>
      </div>

      <TripTable onDelete={setDeleteId} onEdit={handleEdit} />

      <Modal
        size="xl"
        open={modalOpen}
        onClose={handleModalClose}
        title={editData ? 'Edit trip' : 'Add trip'}
      >
        {modalOpen && (
          <div className="max-h-[70vh] overflow-y-auto pr-1">
            <CreateTripForm key={editData?._id ?? 'new'} editData={editData} onSuccess={handleModalClose} />
          </div>
        )}
      </Modal>

      <ConfirmAlert
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete trip"
        loading={deletePending}
        description="Delete this trip? A trip that already has bookings cannot be deleted. Hide it instead."
      />
    </div>
  );
};

export default TripPage;
