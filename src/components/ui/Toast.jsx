import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react'

export function Toast({
  message,
  type = 'success',
  onClose,
  className = ''
}) {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-success" />,
    error: <XCircle className="w-5 h-5 text-error" />,
    warning: <AlertCircle className="w-5 h-5 text-warning" />
  }

  const bgColors = {
    success: 'bg-green-50 border-success',
    error: 'bg-red-50 border-error',
    warning: 'bg-yellow-50 border-warning'
  }

  return (
    <div className={`fixed top-4 right-4 flex items-center gap-3 px-4 py-3 rounded-lg border ${bgColors[type]} shadow-lg ${className}`}>
      {icons[type]}
      <span className="text-sm font-medium text-gray-800">{message}</span>
      {onClose && (
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
