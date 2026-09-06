import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import './AuthLayout.css';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="auth-container">
      <div className="auth-gradient-bg"></div>
      
      <div className="auth-content">
        <Link to="/" className="auth-logo animate-fade-in">
          <div className="logo-icon">
            <Shield size={24} color="white" />
          </div>
          <span className="logo-text">HolyCity Connect</span>
        </Link>
        <div className="auth-card-wrapper animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="auth-header">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          {children}
        </div>
      </div>

      <div className="auth-illustration">
        <div className="illustration-glow animate-float"></div>
        <div className="illustration-text">
          <h1 className="text-gradient">Welcome To Your Community</h1>
          <p>Connect, engage, and grow together seamlessly.</p>
        </div>
      </div>
    </div>
  );
};
