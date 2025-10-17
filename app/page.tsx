import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            DevTunnel
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            A real-time communication platform built for developers
          </p>
          <p className="text-lg text-gray-400 mb-12">
            Chat, collaborate, and share code with your team in real-time
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Link
              href="/auth/signup"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-lg transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-lg transition-colors"
            >
              Sign In
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold mb-2">Real-time Chat</h3>
              <p className="text-gray-400">
                Instant messaging with your team members in dedicated rooms
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-bold mb-2">Code Snippets</h3>
              <p className="text-gray-400">
                Share code with syntax highlighting for 100+ languages
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">Presence & History</h3>
              <p className="text-gray-400">
                See who's online and access complete message history
              </p>
            </div>
          </div>

          <div className="mt-16 bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4">Features</h2>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>GitHub OAuth authentication</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>Create public & private rooms</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>Real-time message delivery</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>Invite teammates with codes</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>Syntax highlighted code sharing</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <span>Persistent message history</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
