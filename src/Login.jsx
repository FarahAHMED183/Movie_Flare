
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [values, setValues] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Add entrance animation
    const form = document.querySelector('.login-container');
    if (form) {
      form.style.animation = 'fadeInUp 0.8s ease-out';
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });

    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'email':
        if (!value) {
          error = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        }
        break;

      default:
        break;
    }

    setErrors({
      ...errors,
      [name]: error,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate all fields
    const fieldNames = ['email', 'password'];
    const newErrors = {};
    
    fieldNames.forEach(field => {
      validateField(field, values[field]);
      if (errors[field]) {
        newErrors[field] = errors[field];
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user by email
    const user = users.find(u => u.email === values.email);
    
    if (!user) {
      setErrors({
        ...errors,
        email: 'Email not found. Please check your email or sign up.'
      });
      setIsSubmitting(false);
      return;
    }
    
    // Check password
    if (user.password !== values.password) {
      setErrors({
        ...errors,
        password: 'Incorrect password. Please try again.'
      });
      setIsSubmitting(false);
      return;
    }

    // Login successful
    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username
    };

    // Store logged in user in localStorage
    localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
    
    // Store remember me preference
    if (rememberMe) {
      localStorage.setItem('rememberMe', 'true');
    } else {
      localStorage.removeItem('rememberMe');
    }

    console.log('Login successful:', loggedInUser);
    
    // Redirect to home page
    navigate('/');
    setIsSubmitting(false);
  };

  return (
    <div className="auth-page">
      <div className="login-container">
        <div className="auth-header">
          <div className="auth-icon">
            <i className="fas fa-sign-in-alt"></i>
          </div>
          <h1>Welcome Back</h1>
          <p>Sign in to continue your movie journey</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-envelope input-icon"></i>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={values.email}
                onChange={handleChange}
              />
            </div>
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-lock input-icon"></i>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                value={values.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <div className="form-options">
            <label className="checkbox-wrapper">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkbox-custom"></span>
              <span className="checkbox-label">Remember me</span>
            </label>
            
            <Link to="/forgot-password" className="forgot-link">
              Forgot Password?
            </Link>
          </div>

          <button 
            type="submit" 
            className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Signing In...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i>
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="social-login">
          <div className="divider">
            <span>or continue with</span>
          </div>
          
          <div className="social-buttons">
            <button className="social-btn google">
              <i className="fab fa-google"></i>
              <span>Google</span>
            </button>
            
            <button className="social-btn facebook">
              <i className="fab fa-facebook-f"></i>
              <span>Facebook</span>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/SignUp" className="auth-link">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
