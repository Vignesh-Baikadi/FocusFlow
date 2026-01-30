const Login = () => {
  const handleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    // For your real backend → replace with your actual Google OAuth endpoint
    // Example: window.location.href = 'http://localhost:5000/auth/google';

    // Temporary simulation / placeholder (remove or replace when backend is ready)
    alert('Initiating Google Sign-In...\n\n(This is a placeholder — connect to your backend OAuth route)');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full">
        {/* Branding / Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3">FocusFlow</h1>
          <p className="text-gray-600 text-lg">
            Your minimalist productivity companion
          </p>
        </div>

        {/* Welcome Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">Welcome</h2>
            <p className="text-gray-600 text-sm">
              Sign in with your Google account to start tracking your productivity
            </p>
          </div>

          {/* Black button with arrow on right */}
          <button
            onClick={handleLogin}
            className="w-full bg-black text-white hover:bg-gray-900 rounded-md px-6 py-3 font-medium transition-colors flex items-center justify-center gap-2 shadow-sm">
            Sign in with Google
            <span className="text-lg font-bold">→</span>
          </button>

          {/* Terms footer */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              By signing in, you agree to our terms of service and privacy policy
            </p>
          </div>
        </div>

        {/* Bottom features row */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl">⏱️</div>
            <p className="text-xs text-gray-600 mt-1">Pomodoro Timer</p>
          </div>
          <div>
            <div className="text-2xl">📊</div>
            <p className="text-xs text-gray-600 mt-1">Progress Tracking</p>
          </div>
          <div>
            <div className="text-2xl">📝</div>
            <p className="text-xs text-gray-800 mt-2">Daily Reflection</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;