import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Building2, Settings } from 'lucide-react'
import { AuthLayout } from '../../components/layout'
import { AccountTypeCard } from '../../components/ui'

const accountTypes = [
  {
    id: 'user',
    icon: <User className="w-6 h-6" />,
    title: 'User',
    description: 'Create your profile and apply'
  },
  {
    id: 'agency',
    icon: <Building2 className="w-6 h-6" />,
    title: 'Agency',
    description: 'Curate and update opportunities'
  },
  {
    id: 'admin',
    icon: <Settings className="w-6 h-6" />,
    title: 'Admin',
    description: 'Manage portal activities on the platform'
  }
]

export function AccountType() {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  const handleSelect = (id) => {
    setSelected(id)
    setTimeout(() => {
      navigate('/signup', { state: { accountType: id } })
    }, 300)
  }

  return (
    <AuthLayout>
      <div className="text-right mb-8">
        <span className="text-sm text-gray-500">Have an account? </span>
        <Link to="/login" className="text-sm text-primary font-medium hover:underline">
          Sign In
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Choose your account type</h1>
        <p className="text-gray-500 mb-8">
          Choosing your user type allows us to personalize your journey, making it seamless, efficient, and enjoyable. Let's get started!
        </p>

        <div className="space-y-4">
          {accountTypes.map((type) => (
            <AccountTypeCard
              key={type.id}
              icon={type.icon}
              title={type.title}
              description={type.description}
              selected={selected === type.id}
              onClick={() => handleSelect(type.id)}
            />
          ))}
        </div>
      </div>
    </AuthLayout>
  )
}
