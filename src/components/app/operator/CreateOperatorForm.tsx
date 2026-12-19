import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import Input from '../../forms/Input'
import ImageUpload from '../../forms/ImageUpload'
import Switch from '../../forms/Switch'
import Button from '../../ui/Button'
import { useCreateOperator, useUpdateOperator } from '../../../hook/api/useOperator'
import type { IOperator } from '../../../types/operator'

interface OperatorFormValues {
  name: string
  headOffice: string
  description: string
  image: File | null
  is_active: boolean
}

interface IProps {
  onSuccess: () => void
  editData?: IOperator | null
}

const emptyValues: OperatorFormValues = { name: '', headOffice: '', description: '', image: null, is_active: true }

const CreateOperatorForm = ({ onSuccess, editData }: IProps) => {
  const isEdit = !!editData

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<OperatorFormValues>({ defaultValues: emptyValues })

  useEffect(() => {
    if (editData) {
      reset({
        name: editData.name,
        headOffice: editData.headOffice ?? '',
        description: editData.description ?? '',
        image: null,
        is_active: editData.is_active,
      })
    } else {
      reset(emptyValues)
    }
  }, [editData, reset])

  const { mutateAsync: createOperator, isPending: createPending } = useCreateOperator()
  const { mutateAsync: updateOperator, isPending: updatePending } = useUpdateOperator()

  async function onSubmit(data: OperatorFormValues) {
    const payload = {
      name: data.name,
      headOffice: data.headOffice,
      description: data.description,
      image: data.image,
      is_active: data.is_active,
    }
    if (isEdit) {
      await updateOperator({ id: editData!._id, payload })
    } else {
      await createOperator(payload)
    }
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        label="Operator name"
        placeholder="e.g. Himal Deluxe Coaches"
        required
        error={errors.name?.message}
        {...register('name', { required: 'Operator name is required' })}
      />

      <Input
        label="Head office"
        placeholder="e.g. Kalanki, Kathmandu"
        {...register('headOffice')}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">About the operator</label>
        <textarea
          rows={3}
          placeholder="Routes they run, the kind of coaches, what passengers can expect…"
          className="block w-full resize-none rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          {...register('description')}
        />
      </div>

      <div>
        <Controller
          name="image"
          control={control}
          render={({ field: { onChange, ref } }) => (
            <ImageUpload
              ref={ref}
              label="Logo"
              hint={isEdit && editData?.image_url ? 'A logo is already uploaded. Choose a new one to replace it.' : 'Uploaded to Cloudinary. A square image works best.'}
              error={errors.image?.message}
              onChange={onChange}
            />
          )}
        />
        {isEdit && editData?.image_url && (
          <img src={editData.image_url} alt="Current logo" className="mt-3 h-14 w-14 rounded-sm border border-line bg-white object-contain p-1" />
        )}
      </div>

      {isEdit && (
        <Controller
          name="is_active"
          control={control}
          render={({ field: { value, onChange, ref } }) => (
            <Switch
              ref={ref}
              label="Listed on the site"
              hint="Switch off to hide this operator and its trips from passengers"
              checked={value}
              onChange={onChange}
            />
          )}
        />
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Button loading={createPending || updatePending} type="submit">
          {isEdit ? 'Save changes' : 'Add operator'}
        </Button>
      </div>
    </form>
  )
}

export default CreateOperatorForm
