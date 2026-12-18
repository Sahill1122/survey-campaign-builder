import { useRef, useState } from 'react'
import { UploadCloud, X } from 'lucide-react'

const readAsDataURL = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

const readAsText = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsText(file)
  })

/*
  Props:
  - value:    current media -> { type: 'image' | 'lottie', url?, data?, name } or null
  - onChange: called with the new media (or null when removed)
  - allowed:  list of extensions, 'json' means Lottie
*/
export default function FileUpload({
  label,
  value,
  onChange,
  allowed = ['png', 'jpg', 'jpeg', 'gif', 'json'],
  maxSizeMB = 5,
}) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const niceName = (ext) => (ext === 'json' ? 'Lottie' : ext.toUpperCase())

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = '' // lets the user pick the same file again later
    if (!file) return

    const ext = file.name.split('.').pop().toLowerCase()

    if (!allowed.includes(ext)) {
      setError(`Only ${allowed.map(niceName).join(', ')} files are allowed.`)
      return
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File is too large. Maximum size is ${maxSizeMB} MB.`)
      return
    }

    try {
      if (ext === 'json') {
        const data = JSON.parse(await readAsText(file))
        if (!Array.isArray(data.layers)) throw new Error('Not a Lottie file')
        onChange({ type: 'lottie', data, name: file.name })
      } else {
        onChange({ type: 'image', url: await readAsDataURL(file), name: file.name })
      }
      setError('')
    } catch {
      setError('Could not read this file. For Lottie, upload a valid .json animation.')
    }
  }

  return (
    <div>
      {label && <span className="mb-1 block text-xs font-medium text-gray-600">{label}</span>}

      <input
        ref={inputRef}
        type="file"
        accept={allowed.map((e) => `.${e}`).join(',')}
        onChange={handleFile}
        className="hidden"
      />

      {value ? (
        <div className="flex items-center gap-3 rounded-lg border border-gray-300 p-2">
          {value.type === 'image' ? (
            <img src={value.url} alt="" className="h-12 w-12 rounded object-cover" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded bg-purple-100 text-xs font-semibold text-purple-700">
              JSON
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-gray-800">{value.name}</p>
            <p className="text-xs text-gray-500">
              {value.type === 'lottie' ? 'Lottie animation' : 'Image'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(null)
              setError('')
            }}
            aria-label="Remove file"
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-1 rounded-lg border-2 border-dashed border-gray-300 px-4 py-5 text-sm text-gray-600 transition hover:border-blue-500 hover:text-blue-600"
        >
          <UploadCloud size={22} />
          <span>Click to upload</span>
          <span className="text-xs text-gray-400">{allowed.map(niceName).join(', ')}</span>
        </button>
      )}

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}