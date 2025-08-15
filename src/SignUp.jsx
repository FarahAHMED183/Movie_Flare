import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignupForm = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    username: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Add entrance animation
    const form = document.querySelector('.signup-container');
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
      case 'name':
        if (!value) {
          error = 'Name is required';
        } else if (value.length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;

      case 'email':
        if (!value) {
          error = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;

      case 'username':
        if (!value) {
          error = 'Username is required';
        } else if (/\s/g.test(value)) {
          error = 'Username cannot contain spaces';
        } else if (value.length < 3) {
          error = 'Username must be at least 3 characters';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 8) {
          error = 'Password must be at least 8 characters';
        } else if (!/[a-z]/.test(value)) {
          error = 'Password must contain at least one lowercase letter';
        } else if (!/[A-Z]/.test(value)) {
          error = 'Password must contain at least one uppercase letter';
        } else if (!/\d/.test(value)) {
          error = 'Password must contain at least one digit';
        } else if (!/[!@#$%^&*]/.test(value)) {
          error = 'Password must contain at least one special character';
        }
        break;

      case 'confirmPassword':
        if (!value) {
          error = 'Please confirm your password';
        } else if (value !== values.password) {
          error = 'Passwords do not match';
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
    const fieldNames = ['name', 'email', 'username', 'password', 'confirmPassword'];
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
    
    // Store user data in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email or username already exists
    const existingUser = users.find(user => 
      user.email === values.email || user.username === values.username
    );
    
    if (existingUser) {
      setErrors({
        ...errors,
        email: existingUser.email === values.email ? 'Email already registered' : '',
        username: existingUser.username === values.username ? 'Username already taken' : ''
      });
      setIsSubmitting(false);
      return;
    }

    // Create new user object
    const newUser = {
      id: Date.now(),
      name: values.name,
      email: values.email,
      username: values.username,
      password: values.password, // In a real app, this should be hashed
      createdAt: new Date().toISOString()
    };

    // Add to users array
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    console.log('User registered successfully:', newUser);
    
    // Show success message and redirect to login
    alert('Registration successful! Please login with your credentials.');
    navigate('/Login');
    setIsSubmitting(false);
  };

  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, color: '#e0e0e0', text: '' };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    const colors = ['#ff4444', '#ff8800', '#ffbb33', '#00C851', '#007E33'];
    const texts = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    
    return {
      strength: strength - 1,
      color: colors[strength - 1] || '#e0e0e0',
      text: texts[strength - 1] || ''
    };
  };

  const passwordStrength = getPasswordStrength(values.password);

  return (
    <div className="auth-page">
      <div className="signup-container">
        <div className="auth-header">
          <div className="auth-icon">
            <i className="fas fa-user-plus"></i>
          </div>
          <h1>Create Account</h1>
          <p>Join us and discover amazing movies</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-user input-icon"></i>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className={`form-input ${errors.name ? 'error' : ''}`}
                value={values.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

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
              <i className="fas fa-at input-icon"></i>
              <input
                type="text"
                name="username"
                placeholder="Username"
                className={`form-input ${errors.username ? 'error' : ''}`}
                value={values.username}
                onChange={handleChange}
              />
            </div>
            {errors.username && <span className="error-message">{errors.username}</span>}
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
            {values.password && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className="strength-fill" 
                    style={{ 
                      width: `${(passwordStrength.strength + 1) * 20}%`,
                      backgroundColor: passwordStrength.color
                    }}
                  ></div>
                </div>
                <span className="strength-text" style={{ color: passwordStrength.color }}>
                  {passwordStrength.text}
                </span>
              </div>
            )}
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <i className="fas fa-lock input-icon"></i>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm Password"
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                value={values.confirmPassword}
                onChange={handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
          </div>

          <button 
            type="submit" 
            className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Creating Account...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus"></i>
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/Login" className="auth-link">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
