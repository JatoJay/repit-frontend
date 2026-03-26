import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from './OnboardingLayout'
import { Chip } from '../../components/ui'

const occupationOptions = [
  'ICT',
  'Software Developer',
  'Cyber security Expert',
  'Technician',
  'Civil Servant',
  'Other',
  'Fashion designer',
  'Artisan',
  'Waitress',
  'Waiter',
  'Driver',
  'Graphics Designer',
  'System Administrator',
  'Architect',
  'Quantity Surveyor',
  'Entrepreneur',
  'Product Designer',
  'Data Analyst',
  'Engineer',
  'Building'
]

export function Occupation() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggleOccupation = (occupation) => {
    setSelected((prev) =>
      prev.includes(occupation)
        ? prev.filter((o) => o !== occupation)
        : [...prev, occupation]
    )
  }

  const handleContinue = () => {
    navigate('/onboarding/location')
  }

  const handleSkip = () => {
    navigate('/onboarding/location')
  }

  return (
    <OnboardingLayout
      currentStep={2}
      title="What is your Occupation?"
      onContinue={handleContinue}
      onSkip={handleSkip}
    >
      <div className="flex flex-wrap gap-3 justify-center">
        {occupationOptions.map((occupation) => (
          <Chip
            key={occupation}
            label={occupation}
            selected={selected.includes(occupation)}
            removable
            onClick={() => toggleOccupation(occupation)}
            onRemove={() => toggleOccupation(occupation)}
          />
        ))}
      </div>
    </OnboardingLayout>
  )
}
