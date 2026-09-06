import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { registerUser } from '../../api/auth';
import { UserPlus } from 'lucide-react';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    password_confirm: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.password_confirm) {
      setError('Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    setError('');

    try {
      await registerUser(formData);
      navigate('/sign-in'); // Redirect after successful registration
    } catch (err: any) {
      setError(
        err.response?.data?.detail || 
        (err.response?.data && Object.values(err.response.data)[0] as string) || 
        'Failed to sign up. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create an Account"
      subtitle="Join HolyCity Connect today"
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {error && (
          <div style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', fontSize: '0.875rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            {error}
          </div>
        )}
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input
            label="First Name"
            name="first_name"
            placeholder="John"
            value={formData.first_name}
            onChange={handleChange}
            required
            style={{ marginBottom: 0 }}
          />
          <Input
            label="Last Name"
            name="last_name"
            placeholder="Doe"
            value={formData.last_name}
            onChange={handleChange}
            required
            style={{ marginBottom: 0 }}
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ marginBottom: 0 }}
        />
        
        <Input
          label="Phone Number (Optional)"
          type="tel"
          name="phone"
          placeholder="+1 234 567 8900"
          value={formData.phone}
          onChange={handleChange}
          style={{ marginBottom: 0 }}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ marginBottom: 0 }}
        />
        
        <Input
          label="Confirm Password"
          type="password"
          name="password_confirm"
          placeholder="••••••••"
          value={formData.password_confirm}
          onChange={handleChange}
          required
          style={{ marginBottom: 0 }}
        />

        <Button type="submit" isLoading={isLoading} style={{ marginTop: '1rem', width: '100%' }}>
          <UserPlus size={18} style={{ marginRight: '0.5rem' }} />
          Sign Up
        </Button>

        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/sign-in" style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>
            Sign in
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
