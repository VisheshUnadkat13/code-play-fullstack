import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, User, Mail, Lock, Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  const { register } = useAuthStore();

  const validateForm = () => {
    const errors: Record<string, string> = {};

    // Name validation
    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = 'Password must contain uppercase, lowercase, and number';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear validation error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await register(formData.name.trim(), formData.email.toLowerCase().trim(), formData.password);
      setSuccess('Account created successfully! Redirecting to dashboard...');
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
    } catch (error: any) {
      setError(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getInputClassName = (field: string) => {
    const baseClass = "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg focus:ring-2 focus:ring-purple-500/20 text-white placeholder-gray-400 transition-colors";
    
    if (validationErrors[field]) {
      return `${baseClass} border-red-500 focus:border-red-500`;
    }
    
    if (formData[field as keyof typeof formData] && !validationErrors[field]) {
      return `${baseClass} border-green-500 focus:border-green-500`;
    }
    
    return `${baseClass} border-gray-600 focus:border-purple-500`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-gray-400">Join CodePlay and start your coding journey</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm mb-6"
            >
              {error}
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-green-400 text-sm mb-6 flex items-center space-x-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{success}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={getInputClassName('name')}
                  placeholder="Enter your full name"
                  disabled={isLoading}
                />
                {formData.name && !validationErrors.name && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                )}
              </div>
              {validationErrors.name && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={getInputClassName('email')}
                  placeholder="Enter your email address"
                  disabled={isLoading}
                />
                {formData.email && !validationErrors.email && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                )}
              </div>
              {validationErrors.email && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={getInputClassName('password')}
                  placeholder="Create a strong password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {validationErrors.password && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.password}</p>
              )}
              <div className="mt-2 text-xs text-gray-400">
                Password must be 8+ characters with uppercase, lowercase, and number
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={getInputClassName('confirmPassword')}
                  placeholder="Confirm your password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  disabled={isLoading}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {validationErrors.confirmPassword && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
                Sign in here
              </Link>
            </p>
          </div>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-blue-400 text-sm text-center">
              🔒 Your data is secure. We use industry-standard encryption to protect your information.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;






// import React, { useState, useRef, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// // Icons from lucide-react (assuming available in the environment)
// import { UserPlus, Mail, Lock, Eye, EyeOff, Loader2, CheckCircle, User } from 'lucide-react';

// /**
//  * MOCK: Simulating react-router-dom Link component for a runnable single-file app.
//  * In a full application, replace this with 'import { Link } from "react-router-dom";'
//  */
// const Link = ({ to, children, className }) => (
//     <a href={to} className={className} onClick={(e) => { e.preventDefault(); console.log(`Navigating to ${to}`); }}>
//         {children}
//     </a>
// );

// /**
//  * MOCK: Simulating useAuthStore hook containing the registration logic.
//  * This function now performs the actual dynamic API call to the user's backend.
//  */
// const useAuthStore = () => {
//     // This URL matches the user's provided Spring Boot endpoint.
//     const REGISTER_URL = 'http://localhost:3001/api/auth/public/register';
    
//     // The 'name' from the frontend form maps to 'username' in the backend entity.
//     const register = async (name, email, password) => {
//         const payload = {
//             username: name,
//             email: email,
//             password: password,
//         };

//         try {
//             const response = await fetch(REGISTER_URL, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(payload),
//             });

//             if (response.ok) {
//                 // Backend returns 201 CREATED for success
//                 console.log("Registration successful!");
//                 // Optionally return the success message or response text
//                 return await response.text(); 
//             } else {
//                 // Attempt to parse meaningful error (e.g., from validation or duplicate user)
//                 let errorText = await response.text();
                
//                 // If the error response is a standard string, use it, otherwise use a generic message.
//                 if (!errorText || errorText.includes('<html>')) {
//                     errorText = `Registration failed: Status ${response.status}. Please check backend logs.`;
//                 }

//                 throw new Error(errorText);
//             }
//         } catch (error) {
//             console.error("API Error during registration:", error);
//             // Re-throw the error to be caught by the component's handleSubmit
//             throw new Error(error.message || 'Network error occurred. Check server connection.');
//         }
//     };

//     return { register };
// };

// // --- Main App Component (Renamed from Register for single-file export) ---
// const App = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         password: '',
//         confirmPassword: ''
//     });
//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     // Removed TypeScript type annotation: <Record<string, string>>
//     const [validationErrors, setValidationErrors] = useState({}); 
    
//     // Retrieve the dynamic registration function
//     const { register } = useAuthStore();

//     const validateForm = () => {
//         // Removed TypeScript type annotation: Record<string, string>
//         const errors = {}; 

//         // Name validation (maps to 'username' on backend)
//         if (!formData.name.trim()) {
//             errors.name = 'Full name is required';
//         } else if (formData.name.trim().length < 2) {
//             errors.name = 'Name must be at least 2 characters';
//         }

//         // Email validation
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!formData.email) {
//             errors.email = 'Email is required';
//         } else if (!emailRegex.test(formData.email)) {
//             errors.email = 'Please enter a valid email address';
//         }

//         // Password validation
//         if (!formData.password) {
//             errors.password = 'Password is required';
//         } else if (formData.password.length < 8) {
//             errors.password = 'Password must be at least 8 characters';
//         } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
//             errors.password = 'Password must contain uppercase, lowercase, and number';
//         }

//         // Confirm password validation
//         if (!formData.confirmPassword) {
//             errors.confirmPassword = 'Please confirm your password';
//         } else if (formData.password !== formData.confirmPassword) {
//             errors.confirmPassword = 'Passwords do not match';
//         }

//         setValidationErrors(errors);
//         return Object.keys(errors).length === 0;
//     };

//     // Removed TypeScript type annotations: (field: string, value: string)
//     const handleInputChange = (field, value) => {
//         setFormData(prev => ({ ...prev, [field]: value }));
        
//         // Clear validation error for this field when user starts typing
//         if (validationErrors[field]) {
//             setValidationErrors(prev => ({ ...prev, [field]: '' }));
//         }
//     };

//     // Removed TypeScript type annotation: (e: React.FormEvent)
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         if (!validateForm()) {
//             return;
//         }

//         setIsLoading(true);

//         try {
//             // Call the implemented dynamic register function
//             await register(
//                 formData.name.trim(), 
//                 formData.email.toLowerCase().trim(), 
//                 formData.password
//             );

//             setSuccess('Account created successfully! You can now sign in.');
            
//             // Clear form on successful registration
//             setFormData({
//                 name: '',
//                 email: '',
//                 password: '',
//                 confirmPassword: ''
//             });
//         } catch (error) {
//             // Catch error thrown by the fetch call
//             setError(error.message || 'Registration failed. Please try again.');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const getInputClassName = (field) => {
//         const baseClass = "w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg focus:ring-2 focus:ring-purple-500/20 text-white placeholder-gray-400 transition-colors";
        
//         // Removed TypeScript specific keyof typeof formData check and simplified property access
//         const isFieldValid = formData[field] && !validationErrors[field]; 

//         if (validationErrors[field]) {
//             return `${baseClass} border-red-500 focus:border-red-500`;
//         }
        
//         if (isFieldValid) {
//             return `${baseClass} border-green-500 focus:border-green-500`;
//         }
        
//         return `${baseClass} border-gray-600 focus:border-purple-500`;
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-purple-900/20 font-sans">
//             <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="max-w-md w-full"
//             >
//                 {/* Removed Global Style Override for better visuals 
//                     to rely on the default Tailwind 'bg-gray-900' color, 
//                     matching the original environment.
//                 */}
//                 <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-purple-500/20">
//                     <div className="text-center mb-8">
//                         <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
//                             <UserPlus className="w-8 h-8 text-white" />
//                         </div>
//                         <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
//                         <p className="text-gray-400">Join CodePlay and start your coding journey</p>
//                     </div>

//                     {error && (
//                         <motion.div
//                             initial={{ opacity: 0, y: -10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm mb-6"
//                         >
//                             {error}
//                         </motion.div>
//                     )}

//                     {success && (
//                         <motion.div
//                             initial={{ opacity: 0, y: -10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-green-400 text-sm mb-6 flex items-center space-x-2"
//                         >
//                             <CheckCircle className="w-4 h-4" />
//                             <span>{success}</span>
//                         </motion.div>
//                     )}

//                     <form onSubmit={handleSubmit} className="space-y-6">
//                         {/* Full Name */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Full Name (Username) *
//                             </label>
//                             <div className="relative">
//                                 <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                 <input
//                                     type="text"
//                                     value={formData.name}
//                                     onChange={(e) => handleInputChange('name', e.target.value)}
//                                     className={getInputClassName('name')}
//                                     placeholder="Enter your full name"
//                                     disabled={isLoading}
//                                 />
//                                 {formData.name && !validationErrors.name && (
//                                     <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
//                                 )}
//                             </div>
//                             {validationErrors.name && (
//                                 <p className="text-red-400 text-xs mt-1">{validationErrors.name}</p>
//                             )}
//                         </div>

//                         {/* Email */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Email Address *
//                             </label>
//                             <div className="relative">
//                                 <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                 <input
//                                     type="email"
//                                     value={formData.email}
//                                     onChange={(e) => handleInputChange('email', e.target.value)}
//                                     className={getInputClassName('email')}
//                                     placeholder="Enter your email address"
//                                     disabled={isLoading}
//                                 />
//                                 {formData.email && !validationErrors.email && (
//                                     <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
//                                 )}
//                             </div>
//                             {validationErrors.email && (
//                                 <p className="text-red-400 text-xs mt-1">{validationErrors.email}</p>
//                             )}
//                         </div>

//                         {/* Password */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Password *
//                             </label>
//                             <div className="relative">
//                                 <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                 <input
//                                     type={showPassword ? 'text' : 'password'}
//                                     value={formData.password}
//                                     onChange={(e) => handleInputChange('password', e.target.value)}
//                                     className={getInputClassName('password')}
//                                     placeholder="Create a strong password"
//                                     disabled={isLoading}
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
//                                     disabled={isLoading}
//                                 >
//                                     {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                                 </button>
//                             </div>
//                             {validationErrors.password && (
//                                 <p className="text-red-400 text-xs mt-1">{validationErrors.password}</p>
//                             )}
//                             <div className="mt-2 text-xs text-gray-400">
//                                 Password must be 8+ characters with uppercase, lowercase, and number
//                             </div>
//                         </div>

//                         {/* Confirm Password */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-300 mb-2">
//                                 Confirm Password *
//                             </label>
//                             <div className="relative">
//                                 <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                 <input
//                                     type={showConfirmPassword ? 'text' : 'password'}
//                                     value={formData.confirmPassword}
//                                     onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
//                                     className={getInputClassName('confirmPassword')}
//                                     placeholder="Confirm your password"
//                                     disabled={isLoading}
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
//                                     disabled={isLoading}
//                                 >
//                                     {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                                 </button>
//                             </div>
//                             {validationErrors.confirmPassword && (
//                                 <p className="text-red-400 text-xs mt-1">{validationErrors.confirmPassword}</p>
//                             )}
//                         </div>

//                         <motion.button
//                             type="submit"
//                             disabled={isLoading}
//                             whileHover={{ scale: 1.02 }}
//                             whileTap={{ scale: 0.98 }}
//                             className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-purple-500/40"
//                         >
//                             {isLoading ? (
//                                 <>
//                                     <Loader2 className="w-4 h-4 animate-spin mr-2" />
//                                     Creating Account...
//                                 </>
//                             ) : (
//                                 'Create Account'
//                             )}
//                         </motion.button>
//                     </form>

//                     <div className="mt-6 text-center">
//                         <p className="text-gray-400">
//                             Already have an account?{' '}
//                             <Link to="/Dashboard" className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
//                                 Sign in here
//                             </Link>
//                         </p>
//                     </div>

//                     {/* Security Notice */}
//                     <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
//                         <p className="text-blue-400 text-sm text-center">
//                             🔒 Your data is secure. We use industry-standard encryption.
//                         </p>
//                     </div>
//                 </div>
//             </motion.div>
//         </div>
//     );
// };

// export default App;