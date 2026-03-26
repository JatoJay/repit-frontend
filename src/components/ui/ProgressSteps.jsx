export function ProgressSteps({
  totalSteps = 4,
  currentStep = 1,
  className = ''
}) {
  return (
    <div className={`flex gap-2 justify-center ${className}`}>
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className={`h-1 w-12 rounded-full transition-colors ${
            i < currentStep ? 'bg-primary' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  )
}
