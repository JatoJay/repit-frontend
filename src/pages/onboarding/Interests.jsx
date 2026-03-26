import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from './OnboardingLayout'
import { Chip } from '../../components/ui'

const interestOptions = [
  'Job Opportunities',
  'Networking',
  'Marketplace',
  'Skill Development',
  'Entertainment',
  'Community Engagement',
  'Exploration',
  'Lifestyle Goals'
]

export function Interests() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState([])

  const toggleInterest = (interest) => {
    setSelected((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    )
  }

  const handleContinue = () => {
    navigate('/onboarding/occupation')
  }

  const handleSkip = () => {
    navigate('/onboarding/occupation')
  }

  return (
    <OnboardingLayout
      currentStep={1}
      title="What Interest you to join RepIt"
      onContinue={handleContinue}
      onSkip={handleSkip}
      showBack={false}
    >
      <div className="flex flex-wrap gap-3 justify-center">
        {interestOptions.map((interest) => (
          <Chip
            key={interest}
            label={interest}
            selected={selected.includes(interest)}
            removable
            onClick={() => toggleInterest(interest)}
            onRemove={() => toggleInterest(interest)}
          />
        ))}
      </div>
    </OnboardingLayout>
  )
}
