import { Check } from 'lucide-react'

export function Checkbox({
  checked = false,
  onChange,
  label,
  className = ''
}) {
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <div
        onClick={() => onChange?.(!checked)}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
          checked
            ? 'bg-primary border-primary'
            : 'border-gray-300 hover:border-primary'
        }`}
      >
        {checked && <Check className="w-3 h-3 text-white" />}
      </div>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  )
}
