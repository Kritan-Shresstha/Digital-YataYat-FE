import { useState, useId, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import Input from '../../forms/Input'
import Select from '../../forms/Select'
import Button from '../../ui/Button'
import { useGetManageOperators } from '../../../hook/api/useOperator'
import { useCreateTrip, useUpdateTrip } from '../../../hook/api/useTrip'
import { AMENITIES, CITIES, VEHICLE_TYPES } from '../../../constants/site'
import { fromNepalInput, toNepalInput } from '../../../helper/format'
import type { ITrip, TripDTO, VehicleType } from '../../../types/trip'

interface TripFormValues {
  operatorId: string
  from: string
  to: string
  departure: string
  hours: number
  minutes: number
  price: number
  totalSeats: number
  vehicleType: VehicleType | ''
  boardingPoint: string
  droppingPoint: string
  description: string
  amenities: string[]
  is_featured: boolean
  is_active: boolean
}

interface IProps {
  onSuccess: () => void
  editData?: ITrip | null
}

const emptyValues: TripFormValues = {
  operatorId: '',
  from: '',
  to: '',
  departure: '',
  hours: 6,
  minutes: 0,
  price: 0,
  totalSeats: 40,
  vehicleType: '',
  boardingPoint: '',
  droppingPoint: '',
  description: '',
  amenities: [],
  is_featured: false,
  is_active: true,
}

const CreateTripForm = ({ onSuccess, editData }: IProps) => {
  const isEdit = !!editData
  const hasBookings = (editData?.seatsBooked.length ?? 0) > 0
  const { data: operators } = useGetManageOperators()
  const { mutateAsync: createTrip, isPending: createPending } = useCreateTrip()
  const { mutateAsync: updateTrip, isPending: updatePending } = useUpdateTrip()
  const [images, setImages] = useState<{ file: File; preview: string }[]>([])
  const featuredId = useId()
  const activeId = useId()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<TripFormValues>({ defaultValues: emptyValues })

  // Fill the form when editing. Runs again once the operators have loaded,
  // so the operator dropdown can show the right name.
  useEffect(() => {
    if (editData) {
      reset({
        operatorId: editData.operatorId,
        from: editData.from,
        to: editData.to,
        departure: toNepalInput(editData.departure),
        hours: Math.floor(editData.durationMinutes / 60),
        minutes: editData.durationMinutes % 60,
        price: editData.price,
        totalSeats: editData.totalSeats,
        vehicleType: editData.vehicleType,
        boardingPoint: editData.boardingPoint ?? '',
        droppingPoint: editData.droppingPoint ?? '',
        description: editData.description ?? '',
        amenities: editData.amenities,
        is_featured: editData.is_featured,
        is_active: editData.is_active,
      })
    } else {
      reset(emptyValues)
    }
  }, [editData, operators, reset])

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    const next = files.map((file) => ({ file, preview: URL.createObjectURL(file) }))
    setImages((prev) => [...prev, ...next])
    e.target.value = ''
  }

  function removeImage(index: number) {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview)
      return prev.filter((_, i) => i !== index)
    })
  }

  async function onSubmit(data: TripFormValues) {
    const durationMinutes = data.hours * 60 + data.minutes
    if (durationMinutes < 30) {
      setError('hours', { message: 'Travel time must be at least 30 minutes' })
      return
    }

    const payload: TripDTO = {
      operatorId: data.operatorId,
      from: data.from.trim(),
      to: data.to.trim(),
      departure: fromNepalInput(data.departure),
      durationMinutes,
      price: data.price,
      totalSeats: data.totalSeats,
      vehicleType: data.vehicleType as VehicleType,
      amenities: data.amenities,
      boardingPoint: data.boardingPoint,
      droppingPoint: data.droppingPoint,
      description: data.description,
      images: images.map((i) => i.file),
      is_featured: data.is_featured,
      ...(isEdit && { is_active: data.is_active }),
    }

    if (isEdit) {
      await updateTrip({ id: editData!._id, payload })
    } else {
      await createTrip(payload)
    }
    onSuccess()
  }

  const textareaClass =
    'block w-full resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Operator"
          error={errors.operatorId?.message}
          {...register('operatorId', { required: 'Choose an operator' })}
        >
          <option value="">Choose an operator</option>
          {(operators ?? []).map((operator) => (
            <option key={operator._id} value={operator._id}>{operator.name}</option>
          ))}
        </Select>

        <Select
          label="Coach type"
          error={errors.vehicleType?.message}
          {...register('vehicleType', { required: 'Choose a coach type' })}
        >
          <option value="">Choose a coach type</option>
          {VEHICLE_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="From"
          list="admin-cities"
          placeholder="e.g. Kathmandu"
          required
          error={errors.from?.message}
          {...register('from', { required: 'Enter the departure city' })}
        />
        <Input
          label="To"
          list="admin-cities"
          placeholder="e.g. Pokhara"
          required
          error={errors.to?.message}
          {...register('to', { required: 'Enter the destination city' })}
        />
        <datalist id="admin-cities">
          {CITIES.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Departure (Nepal time)"
          type="datetime-local"
          required
          error={errors.departure?.message}
          {...register('departure', { required: 'Choose the departure time' })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Travel hours"
            type="number"
            min={0}
            error={errors.hours?.message}
            {...register('hours', { valueAsNumber: true, min: { value: 0, message: 'Cannot be negative' } })}
          />
          <Input
            label="Minutes"
            type="number"
            min={0}
            max={59}
            error={errors.minutes?.message}
            {...register('minutes', { valueAsNumber: true, min: { value: 0, message: 'Cannot be negative' }, max: { value: 59, message: 'Use 0 to 59' } })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Fare per seat (Rs)"
          type="number"
          min={1}
          required
          error={errors.price?.message}
          {...register('price', {
            required: 'Enter the fare per seat',
            valueAsNumber: true,
            min: { value: 1, message: 'Fare must be at least 1' },
          })}
        />
        <Input
          label="Seats on the coach"
          type="number"
          min={8}
          max={60}
          required
          disabled={hasBookings}
          hint={hasBookings ? 'Locked because seats are already booked' : undefined}
          error={errors.totalSeats?.message}
          {...register('totalSeats', {
            required: 'Enter the number of seats',
            valueAsNumber: true,
            min: { value: 8, message: 'At least 8 seats' },
            max: { value: 60, message: 'At most 60 seats' },
          })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Boarding point" placeholder="e.g. Kalanki bus park" {...register('boardingPoint')} />
        <Input label="Dropping point" placeholder="e.g. Pokhara tourist bus park" {...register('droppingPoint')} />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-gray-700">On board</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {AMENITIES.map((item) => (
            <label key={item} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input type="checkbox" value={item} className="h-4 w-4 accent-[#9b2335]" {...register('amenities')} />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">About this coach</label>
        <textarea
          rows={3}
          placeholder="Seat pitch, stops on the way, luggage rules…"
          className={textareaClass}
          {...register('description')}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Coach photos</label>

        {isEdit && editData && editData.image_urls.length > 0 && (
          <div>
            <div className="flex flex-wrap gap-3">
              {editData.image_urls.map((url) => (
                <img key={url} src={url} alt="" className="h-20 w-20 rounded-md border border-line object-cover" />
              ))}
            </div>
            <p className="mt-1 text-xs text-mute">
              Current photos. Choose new ones below to replace all of them, or leave empty to keep them.
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {images.map((img, i) => (
            <div key={img.preview} className="relative h-20 w-20 overflow-hidden rounded-md border border-line">
              <img src={img.preview} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                aria-label="Remove photo"
                className="absolute right-1 top-1 cursor-pointer rounded-full bg-white/80 p-0.5 text-gray-600 transition-colors hover:bg-white hover:text-red-500"
              >
                <X size={12} />
              </button>
            </div>
          ))}
          <input type="file" accept="image/png,image/jpeg,image/jpg,image/webp" multiple onChange={handleImageChange} />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-md border border-line bg-paper px-4 py-3">
        <div>
          <label htmlFor={featuredId} className="cursor-pointer select-none text-sm font-medium text-gray-700">
            Show on the home page
          </label>
          <p className="mt-0.5 text-xs text-mute">Featured trips appear first under "Leaving soon"</p>
        </div>
        <input id={featuredId} type="checkbox" className="h-5 w-5 accent-[#9b2335]" {...register('is_featured')} />
      </div>

      {isEdit && (
        <div className="flex items-center justify-between rounded-md border border-line bg-paper px-4 py-3">
          <div>
            <label htmlFor={activeId} className="cursor-pointer select-none text-sm font-medium text-gray-700">
              On sale
            </label>
            <p className="mt-0.5 text-xs text-mute">Untick to hide this trip without deleting it</p>
          </div>
          <input id={activeId} type="checkbox" className="h-5 w-5 accent-[#9b2335]" {...register('is_active')} />
        </div>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Button loading={createPending || updatePending} type="submit">
          {isEdit ? 'Save changes' : 'Add trip'}
        </Button>
      </div>
    </form>
  )
}

export default CreateTripForm
