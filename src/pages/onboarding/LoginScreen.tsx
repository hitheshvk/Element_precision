import React, { useState } from 'react'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

interface LoginScreenProps {
  onLogin: () => void
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) {
      setError('Please enter your email')
      return
    }
    if (!password.trim()) {
      setError('Please enter your password')
      return
    }
    setError('')
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      setIsLoading(false)
      onLogin()
    }, 1200)
  }

  return (
    <div
      className="flex flex-col h-full"
      style={{ backgroundColor: '#FCFCFD' }}
    >
      {/* Top gradient accent bar */}
      <div
        style={{
          height: '4px',
          background: 'linear-gradient(90deg, #E45913, #F58857, #00BFA6)',
          flexShrink: 0,
        }}
      />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto flex flex-col items-center" style={{ padding: '40px 32px 32px' }}>
        {/* Logo */}
        <div className="flex items-center" style={{ marginBottom: '8px' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M13 3L20 10H13V3Z" fill="#E45913" />
            <path d="M13 3L20 3L20 10" fill="#F58857" />
            <path d="M4 14L11 14V21L4 14Z" fill="#E45913" />
            <path d="M4 14L4 21L11 21" fill="#C44410" />
          </svg>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#3D3C52',
              marginLeft: '8px',
            }}
          >
            whatfix
          </span>
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '13px',
            lineHeight: '18px',
            color: '#6B697B',
            marginBottom: '32px',
          }}
        >
          Sign in to Studio
        </p>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="w-full" style={{ maxWidth: '320px' }}>
          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '13px',
                lineHeight: '18px',
                color: '#3D3C52',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              placeholder="you@company.com"
              style={{
                width: '100%',
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                lineHeight: '20px',
                color: '#3D3C52',
                padding: '10px 12px',
                borderRadius: '8px',
                border: `1px solid ${error && !email ? '#E53E3E' : '#DFDDE7'}`,
                outline: 'none',
                backgroundColor: '#FFFFFF',
                transition: 'border-color 150ms',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#0975D7')}
              onBlur={(e) => (e.target.style.borderColor = error && !email ? '#E53E3E' : '#DFDDE7')}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: '8px' }}>
            <label
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '13px',
                lineHeight: '18px',
                color: '#3D3C52',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                placeholder="Enter your password"
                style={{
                  width: '100%',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: '#3D3C52',
                  padding: '10px 40px 10px 12px',
                  borderRadius: '8px',
                  border: `1px solid ${error && !password ? '#E53E3E' : '#DFDDE7'}`,
                  outline: 'none',
                  backgroundColor: '#FFFFFF',
                  transition: 'border-color 150ms',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#0975D7')}
                onBlur={(e) => (e.target.style.borderColor = error && !password ? '#E53E3E' : '#DFDDE7')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute flex items-center justify-center"
                style={{
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '28px',
                  height: '28px',
                  borderRadius: '4px',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: '#9998A7',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Forgot password */}
          <div style={{ textAlign: 'right', marginBottom: '24px' }}>
            <button
              type="button"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '12px',
                color: '#0975D7',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Forgot password?
            </button>
          </div>

          {/* Error */}
          {error && (
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                color: '#E53E3E',
                marginBottom: '12px',
                textAlign: 'center',
              }}
            >
              {error}
            </div>
          )}

          {/* Sign in button */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center"
            style={{
              width: '100%',
              height: '44px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: isLoading ? '#F58857' : '#E45913',
              color: '#FFFFFF',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              cursor: isLoading ? 'wait' : 'pointer',
              gap: '8px',
              transition: 'background-color 150ms',
            }}
            onMouseEnter={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#C44410' }}
            onMouseLeave={(e) => { if (!isLoading) e.currentTarget.style.backgroundColor = '#E45913' }}
          >
            {isLoading ? (
              <div
                style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: '#fff',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite',
                }}
              />
            ) : (
              <>
                Sign in
                <ArrowRight size={16} />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center" style={{ margin: '24px 0', gap: '12px' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#DFDDE7' }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                color: '#9998A7',
              }}
            >
              or
            </span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#DFDDE7' }} />
          </div>

          {/* SSO button */}
          <button
            type="button"
            onClick={onLogin}
            className="flex items-center justify-center"
            style={{
              width: '100%',
              height: '44px',
              borderRadius: '8px',
              border: '1px solid #DFDDE7',
              backgroundColor: '#FFFFFF',
              color: '#3D3C52',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '14px',
              cursor: 'pointer',
              gap: '8px',
              transition: 'border-color 150ms, background-color 150ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C5C3D1'
              e.currentTarget.style.backgroundColor = '#F6F6F9'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#DFDDE7'
              e.currentTarget.style.backgroundColor = '#FFFFFF'
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1z" stroke="#6B697B" strokeWidth="1.2" />
              <path d="M1 8h14" stroke="#6B697B" strokeWidth="1.2" />
              <path d="M8 1c2 2 3 4.5 3 7s-1 5-3 7" stroke="#6B697B" strokeWidth="1.2" />
              <path d="M8 1c-2 2-3 4.5-3 7s1 5 3 7" stroke="#6B697B" strokeWidth="1.2" />
            </svg>
            Continue with SSO
          </button>
        </form>
      </div>

      {/* Spinner animation */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default LoginScreen

