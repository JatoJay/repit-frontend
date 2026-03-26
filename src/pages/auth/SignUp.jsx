import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthLayout } from '../../components/layout'
import { Input, Button, Checkbox } from '../../components/ui'

export function SignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  })
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.firstName) newErrors.firstName = 'First name is required'
    if (!formData.lastName) newErrors.lastName = 'Last name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    navigate('/verify-email', { state: { email: formData.email } })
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
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Create Account with <span className="text-primary">RepIt</span>
        </h1>
        <p className="text-gray-500 mb-8">
          Joining is quick, secure, and easy—get started now to explore everything we have to offer!
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Firstname"
              placeholder="Enter your firstname"
              value={formData.firstName}
              onChange={handleChange('firstName')}
              error={errors.firstName}
              showTooltip
            />
            <Input
              label="Lastname"
              placeholder="Enter your lastname"
              value={formData.lastName}
              onChange={handleChange('lastName')}
              error={errors.lastName}
              showTooltip
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange('email')}
            error={errors.email}
            showTooltip
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange('password')}
            error={errors.password}
            showTooltip
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Enter your password"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
            showTooltip
          />

          <Checkbox
            checked={formData.agreeTerms}
            onChange={(checked) => setFormData({ ...formData, agreeTerms: checked })}
            label={
              <span>
                I agree to the <Link to="/terms" className="text-primary hover:underline">Terms</Link> and{' '}
                <Link to="/conditions" className="text-primary hover:underline">Condition</Link>
              </span>
            }
          />
          {errors.agreeTerms && <p className="text-sm text-error">{errors.agreeTerms}</p>}

          <Button type="submit" fullWidth>
            Create Account
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
