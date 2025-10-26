import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (data.success) {
        // In a real app, you'd store the token securely
        console.log('Login successful, token:', data.token);
        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Invalid password.');
      }
    } catch (err) {
      setError('An error occurred during login.');
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h1 className="text-center">Admin Login</h1>
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label htmlFor="password-input" className="form-label">Password</label>
          <input 
            type="password"
            className="form-control"
            id="password-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
      <hr />
      <div className="text-center text-muted">
        <p>Players will join via a special link.</p>
      </div>
    </div>
  );
};

export default LoginPage;
