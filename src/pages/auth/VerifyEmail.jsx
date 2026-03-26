import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AuthLayout } from '../../components/layout'
import { OTPInput, Button, Toast } from '../../components/ui'

export function VerifyEmail() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || 'your email'

  const [otp, setOtp] = useState('')
  const [timer, setTimer] = useState(56)
  const [showToast, setShowToast] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const handleVerify = () => {
    if (otp.length !== 6) return

    setIsVerifying(true)
    setTimeout(() => {
      setShowToast(true)
      setTimeout(() => {
        navigate('/onboarding/interests')
      }, 1500)
    }, 1000)
  }

  const handleResend = () => {
    if (timer > 0) return
    setTimer(56)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <AuthLayout>
      {showToast && (
        <Toast
          message="Email verified successfully"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <div className="text-right mb-8">
        <span className="text-sm text-gray-500">Have an account? </span>
        <a href="/login" className="text-sm text-primary font-medium hover:underline">
          Sign In
        </a>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Email Verification</h1>
        <p className="text-gray-500 mb-8">
          Please check your email for a verification link to activate your account.
        </p>

        <OTPInput
          length={6}
          value={otp}
          onChange={setOtp}
          className="mb-4"
        />

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={handleResend}
            disabled={timer > 0}
            className={`text-sm font-medium ${timer > 0 ? 'text-gray-400' : 'text-primary hover:underline'}`}
          >
            Resend Code
          </button>
          <span className={`text-sm ${timer <= 10 ? 'text-error' : 'text-gray-500'}`}>
            {formatTime(timer)}
          </span>
        </div>

        <Button
          fullWidth
          onClick={handleVerify}
          disabled={otp.length !== 6 || isVerifying}
        >
          {isVerifying ? 'Verifying...' : 'Verify'}
        </Button>
      </div>
    </AuthLayout>
  )
}
