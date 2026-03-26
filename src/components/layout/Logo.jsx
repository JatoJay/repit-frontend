export function Logo({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10'
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg className={sizes[size]} viewBox="0 0 40 24" fill="none">
        <rect x="0" y="0" width="8" height="24" fill="#E91E8C" transform="skewX(-15)" />
        <rect x="12" y="0" width="8" height="24" fill="#E91E8C" transform="skewX(-15)" />
        <rect x="24" y="0" width="8" height="24" fill="#E91E8C" transform="skewX(-15)" />
      </svg>
      <span className="font-bold text-xl text-gray-900">RepIt</span>
    </div>
  )
}
