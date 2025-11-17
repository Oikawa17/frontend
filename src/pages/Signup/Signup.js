// frontend/src/pages/Signup/Signup.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

const API_URL = 'http://localhost:3001/api/auth';

function Signup() {
  const [role, setRole] = useState('tenant'); // 'tenant' or 'owner'
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    // Owner fields
    propertyName: '',
    address: '',
    description: '',
    roomsAndRates: '',
    amenities: '',
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match.');
    }
    if (!agreedToTerms) {
      return setError('You must agree to the Terms and Conditions.');
    }
    
    // 7a. OTP is handled on the backend (defaulted)

    try {
      const payload = { ...formData, role };
      const response = await axios.post(`${API_URL}/signup`, payload);
      setMessage(response.data.message);
      // Redirect to login after successful signup
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred during signup.');
    }
  };

  return (
    <div className="signup-container">
      <h2>Create Your Account</h2>

      <div className="role-selector">
        <button
          className={role === 'tenant' ? 'active' : ''}
          onClick={() => setRole('tenant')}
        >
          I am a Tenant
        </button>
        <button
          className={role === 'owner' ? 'active' : ''}
          onClick={() => setRole('owner')}
        >
          I am an Owner
        </button>
      </div>

      <form className="signup-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}

        <div className="form-group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />
        </div>

        {/* 7b. Owner-specific fields */}
        {role === 'owner' && (
          <div className="owner-fields">
            <h3>Property Details</h3>
            <input
              type="text"
              name="propertyName"
              placeholder="Property Name"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Property Address"
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Brief Description of Property"
              onChange={handleChange}
            ></textarea>
            <textarea
              name="roomsAndRates"
              placeholder="Available Rooms and Rates (e.g., Single - $200/mo, Double - $150/mo)"
              onChange={handleChange}
            ></textarea>
            <textarea
              name="amenities"
              placeholder="Services or Amenities (e.g., Wi-Fi, Laundry, Curfew)"
              onChange={handleChange}
            ></textarea>
          </div>
        )}

        {/* 7c. Terms and Conditions */}
        <div className="terms-container">
          <div className="terms-box">
            <p><strong>Terms and Conditions</strong></p>
            <p>
              This is the default terms and conditions text. By checking this
              box, you agree to our terms of service, privacy policy, and all
              house rules set forth by property owners. You also agree to
              receive OTP messages for verification.
            </p>
          </div>
          <label className="terms-checkbox">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
            />
            I agree to the Terms and Conditions
          </label>
        </div>

        <button type="submit" className="submit-btn" disabled={!agreedToTerms}>
          Register
        </button>
      </form>
    </div>
  );
}

export default Signup;
