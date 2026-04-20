import { use, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import { sendEmailVerification, updateProfile } from "firebase/auth";

const Register = () => {
  const [username, setUsername] = useState('');
  const [photo, setPhotoUrl] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  
  const { createUser, signInWithGoogle, setUser } = use(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Password validation
    const passChecker = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+={}[\]:;"'<>,.?/\\|`~]).{7,}$/;
    if (!passChecker.test(password)) {
      setError('Password must contain at least 7 characters, one uppercase letter, one number, and one special character.');
      return;
    }

    // Create user
    createUser(email, password)
      .then(res => {
        const profile = {
          displayName: username,
          photoURL: photo
        };
        
        // Wait for the profile to be updated before navigating or setting state
        updateProfile(res.user, profile)
          .then(() => {
            setSuccess(true);
            e.target.reset();
            // Manually update the user context so the Navbar instantly reflects changes
            setUser((prevUser) => ({ ...prevUser, displayName: username, photoURL: photo }));
            
            // Save the user in the MongoDB database
            const userInfo = {
              name: username,
              email: email,
              createdAt: new Date().toISOString()
            };
            
            fetch('http://localhost:3000/users', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(userInfo)
            })
            .then(res => res.json())
            .then(() => {
               sendEmailVerification(res.user).then(() => alert('Please verify your email address'));
               navigate('/login');
            });
          })
          .catch(err => setError(err.message));
      })
      .catch(err => setError(err.message));
  };

  return (
    <div className="min-h-screen  flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm p-8 space-y-6 border border-gray-100">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Register Now!</h1>
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-[#8b5cf6] font-medium hover:underline">
              Login Now
            </Link>
          </p>
        </div>

        {/* Status Messages */}
        {success && <p className="text-center text-sm text-green-500">Account Created Successfully!</p>}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">
              Name
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Mariam Swarna"
              className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="smsowkothasan@gmail.com"
              className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
              required
            />
          </div>

          {/* Image URL Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="photo">
              Image-URL
            </label>
            <input
              id="photo"
              type="url"
              value={photo}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://example.com/profile.jpg"
              className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="*************"
                className="w-full px-4 py-2.5 pr-12 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#8b5cf6] text-white font-medium py-2.5 rounded-md hover:bg-purple-600 transition-colors mt-2"
          >
            Register
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="grow border-t border-gray-200"></div>
          <span className="px-4 text-sm font-medium text-gray-900 bg-white">OR</span>
          <div className="grow border-t border-gray-200"></div>
        </div>

        {/* Google Sign Up */}
        <button
        onClick={()=> signInWithGoogle()}
          type="button"
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-800 font-medium py-2.5 rounded-md hover:bg-gray-50 transition-colors shadow-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Sign Up With Google
        </button>

      </div>
    </div>
  );
};

export default Register;