import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../../components/layout'
import { ProgressSteps, Button } from '../../components/ui'

export function OnboardingLayout({
  children,
  currentStep,
  totalSteps = 4,
  title,
  onContinue,
  onSkip,
  showBack = true,
  continueDisabled = false
}) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between p-6">
        <Logo />
        <span className="text-sm text-gray-500">Welcome to RepIt, Ibrahim</span>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {showBack && currentStep > 1 && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <ProgressSteps totalSteps={totalSteps} currentStep={currentStep} className="mb-8" />

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-8">{title}</h1>

        <div className="mb-8">
          {children}
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onSkip}
            className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
          >
            Skip
          </button>
          <Button onClick={onContinue} variant="outline" disabled={continueDisabled}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
