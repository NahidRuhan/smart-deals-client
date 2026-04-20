import { sendPasswordResetEmail } from 'firebase/auth';
import { use, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';
import { auth } from '../firebase/firebase.init';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const emailRef = useRef();
  const { signUser, signInWithGoogle, signOutUser } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    signUser(email, password)
      .then((res) => {
        if (!res.user.emailVerified) {
          alert('Please verify your email address');
          signOutUser(); // Log them back out so they don't show up in the Navbar
          return;
        }
        navigate(location.state || '/');
      })
      .catch((error) => setError(error.message));
  };

  const handleForget = () => {
    const refEmail = emailRef.current.value;
    if (!refEmail) {
      alert("Please enter your email address first.");
      return;
    }
    sendPasswordResetEmail(auth, refEmail)
      .then(() => alert('Please check your email for the password reset link.'))
      .catch((err) => setError(err.message));
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((res) => {
        const userInfo = {
          name: res.user?.displayName,
          email: res.user?.email,
          createdAt: new Date().toISOString()
        };
        fetch('http://localhost:3000/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userInfo)
        })
        .then(() => {
          navigate(location.state || '/');
        });
      })
      .catch((err) => setError(err.message));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm p-8 space-y-6 border border-gray-100">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Login</h1>
          <p className="text-gray-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#8b5cf6] font-medium hover:underline">
              Register Now
            </Link>
          </p>
        </div>

        {/* Error Message */}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              ref={emailRef}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="smsowkothasan@gmail.com"
              className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="*************"
              className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
              required
            />
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-start mt-1">
            <button
              onClick={handleForget}
              type="button"
              className="text-sm text-gray-500 hover:text-[#8b5cf6] transition-colors focus:outline-none"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#8b5cf6] text-white font-medium py-2.5 rounded-md hover:bg-purple-600 transition-colors mt-4"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="grow border-t border-gray-200"></div>
          <span className="px-4 text-sm font-medium text-gray-900 bg-white">OR</span>
          <div className="grow border-t border-gray-200"></div>
        </div>

        {/* Google Sign In */}
        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-800 font-medium py-2.5 rounded-md hover:bg-gray-50 transition-colors shadow-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Sign In With Google
        </button>

      </div>
    </div>
  );
};

export default Login;