import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, UserPlus } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual authentication
    navigate('/app');
  };

  return (
    <div className="login-container">
      <div className="login-content animate-fade-in">
        <div className="login-card glass-panel">
          <div className="login-header">
            <div className="logo-wrapper">
              <Activity size={32} color="white" />
            </div>
            <h1>Welcome Back</h1>
            <p className="subtitle">Sign in to your regulatory dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                type="email"
                className="input-field"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-block">
                <span>Sign In</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="alternate-actions">
              <button type="button" className="btn btn-secondary btn-block">
                <UserPlus size={18} />
                <span>Create Account</span>
              </button>
            </div>

            <div className="login-links">
              <a href="#" className="link">Forgot password?</a>
              <span className="separator">•</span>
              <a href="#" className="link">Help & Support</a>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .login-container {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top right, #e0f2fe, #f8fafc 40%),
                      radial-gradient(circle at bottom left, #f5f3ff, #f8fafc 40%);
          position: relative;
          overflow: hidden;
        }

        .login-container::before {
          content: '';
          position: absolute;
          width: 120%;
          height: 120%;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2394a3b8' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.5;
        }

        .login-content {
          width: 100%;
          max-width: 440px;
          padding: var(--spacing-md);
          position: relative;
          z-index: 10;
        }

        .login-card {
          padding: 3rem 2.5rem;
          border-radius: var(--radius-lg);
          background: rgba(255, 255, 255, 0.85);
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .logo-wrapper {
          width: 64px;
          height: 64px;
          background: var(--primary-gradient);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          box-shadow: 0 10px 25px -5px rgba(59, 130, 246, 0.5);
        }

        .subtitle {
          color: var(--text-secondary);
          margin-top: 0.5rem;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .btn-block {
          width: 100%;
          padding: 0.875rem;
          font-size: 1rem;
        }

        .login-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .link:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        .separator {
            color: var(--border-color);
        }

        .alternate-actions {
            margin-top: 0rem;
            padding-top: 1rem;
            border-top: 1px solid var(--border-color);
        }
      `}</style>
    </div>
  );
};

export default Login;
