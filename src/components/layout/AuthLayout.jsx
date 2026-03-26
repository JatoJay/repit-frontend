import { Logo } from './Logo'

export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-b from-purple-300 via-purple-400 to-pink-300 p-12 flex-col justify-between">
        <Logo size="lg" />
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-4">
            Connecting Opportunities,<br />
            Talent, and Commerce
          </h1>
          <p className="text-lg opacity-90">
            By integrating advanced algorithms and user-centric design, the platform offers tailored job recommendations, cost-effective advertising solutions, and a vibrant marketplace for products and services.
          </p>
        </div>
        <div />
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
