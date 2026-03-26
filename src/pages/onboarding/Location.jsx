import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from './OnboardingLayout'
import { Chip } from '../../components/ui'

const locationOptions = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Ikeja',
  'FCT',
  'Nasarawa',
  'Kwara',
  'Kogi',
  'Plateau',
  'Kaduna',
  'Gombe',
  'Yola',
  'Zamfara'
]

export function Location() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggleLocation = (location) => {
    setSelected((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    )
  }

  const handleContinue = () => {
    navigate('/home')
  }

  const handleSkip = () => {
    navigate('/home')
  }

  return (
    <OnboardingLayout
      currentStep={4}
      title="What is your location?"
      onContinue={handleContinue}
      onSkip={handleSkip}
    >
      <div className="flex flex-wrap gap-3 justify-center">
        {locationOptions.map((location) => (
          <Chip
            key={location}
            label={location}
            selected={selected.includes(location)}
            removable
            onClick={() => toggleLocation(location)}
            onRemove={() => toggleLocation(location)}
          />
        ))}
      </div>
    </OnboardingLayout>
  )
}
