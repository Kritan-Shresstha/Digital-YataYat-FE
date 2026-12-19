import { forwardRef, useRef, useState, useEffect } from 'react'
import { ImagePlus, X } from 'lucide-react'

export interface ImageUploadProps {
  label?: string
  error?: string
  hint?: string
  accept?: string
  previewHeight?: string
  onChange?: (file: File | null) => void
}

const ImageUpload = forwardRef<HTMLInputElement, ImageUploadProps>(
  (
    {
      label,
      error,
      hint,
      accept = 'image/*',
      previewHeight = 'h-40',
      onChange,
      ...rest
    },
    ref
  ) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const internalRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
      return () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl)
      }
    }, [previewUrl])

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
      const file = e.target.files?.[0] ?? null
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(file ? URL.createObjectURL(file) : null)
      onChange?.(file)
    }

    function clear() {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
      const input = (typeof ref === 'function' ? internalRef : ref ?? internalRef).current
      if (input) input.value = ''
      onChange?.(null)
    }

    const message = error ?? hint

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}

        {previewUrl ? (
          <div className={`relative w-full ${previewHeight} rounded-md overflow-hidden border border-gray-200`}>
            <img
              src={previewUrl}
              alt="Preview"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={clear}
              className="absolute top-2 right-2 rounded-full bg-white/80 p-1 text-gray-600 hover:bg-white hover:text-red-500 transition-colors"
              aria-label="Remove image"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => internalRef.current?.click()}
            className={[
              'flex flex-col items-center justify-center gap-2 w-full h-32 rounded-md',
              'border-2 border-dashed transition-colors',
              error
                ? 'border-red-400 text-red-400 hover:border-red-500 hover:text-red-500'
                : 'border-gray-300 text-gray-400 hover:border-primary/60 hover:text-primary',
            ].join(' ')}
          >
            <ImagePlus size={24} />
            <span className="text-xs">Click to upload image</span>
          </button>
        )}

        <input
          type="file"
          accept={accept}
          className="hidden"
          {...rest}
          ref={(el) => {
            internalRef.current = el
            if (typeof ref === 'function') ref(el)
            else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = el
          }}
          onChange={handleChange}
        />

        {message && (
          <p className={`text-sm ${error ? 'text-red-600' : 'text-gray-500'}`}>
            {message}
          </p>
        )}
      </div>
    )
  }
)

ImageUpload.displayName = 'ImageUpload'

export default ImageUpload
