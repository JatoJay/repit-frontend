import { X } from 'lucide-react'

export function Chip({
  label,
  selected = false,
  removable = false,
  onClick,
  onRemove
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-colors ${
        selected
          ? 'bg-gray-900 text-white border-gray-900'
          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
      }`}
    >
      <span className="text-sm font-medium">{label}</span>
      {removable && selected && (
        <X
          className="w-4 h-4 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation()
            onRemove?.()
          }}
        />
      )}
    </button>
  )
}
