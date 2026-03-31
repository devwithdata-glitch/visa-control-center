import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import './Auth.css';

const Register = () => {
  const [identifier, setIdentifier] = useState(''); // Email or Username
  const [password, setPassword] = useState('');
  // Set role to USER by default. In a real app, an ADMIN role might require special invite codes.
  const [role, setRole] = useState('USER');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleStandardRegister = async (e) => {
    e.preventDefault();
    setError('');

    // Determine if identifier is an email or username
    const isEmail = identifier.includes('@');
    const payload = isEmail ? { email: identifier, password, role } : { username: identifier, password, role };

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // After successful registration, navigate to login
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Google Login failed');

      // Easiest flow is redirecting them to Login so Context gets set there.
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create an Account</h2>
      {error && <p className="error-msg">{error}</p>}

      <div className="google-sso-wrapper">
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => setError('Google Sign-In failed or was cancelled')}
          useOneTap
        />
      </div>

      <div className="auth-divider">
        <span>OR</span>
      </div>

      <form onSubmit={handleStandardRegister} className="auth-form">
        <input 
          type="text" 
          placeholder="Email address or Username" 
          value={identifier} 
          onChange={(e) => setIdentifier(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button type="submit" className="btn-primary">Sign Up</button>
      </form>
    </div>
  );
};

export default Register;
