import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { authApi } from '../services/api';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [isVerify, setIsVerify] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await authApi.register({ firstName, lastName, email, password });
      setIsVerify(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await authApi.verifyOtp({ email, otp });
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Verification failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md border border-border rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-2 font-mono">cyber</h1>
        <p className="text-muted text-sm mb-8">
          {isVerify ? 'Enter the OTP sent to your email' : isRegister ? 'Create your account' : 'Welcome back'}
        </p>

        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded">{error}</p>}

        {isVerify ? (
          <form onSubmit={handleVerify} className="space-y-4">
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="OTP Code"
              className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <button disabled={loading} className="w-full bg-primary text-white py-3 rounded font-medium disabled:opacity-50">
              {loading ? 'Verifying...' : 'Verify'}
            </button>
          </form>
        ) : isRegister ? (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name"
                className="border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name"
                className="border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            </div>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
              className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
              className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <button disabled={loading} className="w-full bg-primary text-white py-3 rounded font-medium disabled:opacity-50">
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
              className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"
              className="w-full border border-border rounded px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-muted hover:text-primary">Forgot password?</Link>
            </div>
            <button disabled={loading} className="w-full bg-primary text-white py-3 rounded font-medium disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}

        {!isVerify && (
          <p className="text-center text-sm text-muted mt-6">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => { setIsRegister(!isRegister); setError(''); }} className="text-primary font-medium hover:underline">
              {isRegister ? 'Sign In' : 'Register'}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
