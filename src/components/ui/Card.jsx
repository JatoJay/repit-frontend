import { ChevronRight } from 'lucide-react'

export function Card({
  children,
  onClick,
  className = '',
  hoverable = false
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-100 p-6 ${
        hoverable ? 'cursor-pointer hover:border-primary hover:shadow-md transition-all' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function AccountTypeCard({
  icon,
  title,
  description,
  selected = false,
  onClick
}) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
        selected
          ? 'border-primary bg-pink-50'
          : 'border-gray-100 hover:border-primary hover:bg-pink-50'
      }`}
    >
      <div className="w-12 h-12 rounded-lg bg-pink-50 flex items-center justify-center text-primary">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      {selected && <ChevronRight className="w-5 h-5 text-primary" />}
    </div>
  )
}
