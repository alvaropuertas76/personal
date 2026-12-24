import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isConfigured, unlock } from '../utils/privateArea';
import { useLanguage } from '../translations/LanguageContext.jsx';

function PrivateLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    setChecking(true);
    try {
      if (await unlock(password)) {
        navigate('/private/calendar');
        return;
      }
    } catch (err) {
      console.error('No se pudo comprobar la contraseña:', err);
    }
    setError(true);
    setPassword('');
    setChecking(false);
  };

  if (!isConfigured) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 text-center">
        <p>{t?.private?.notConfigured || 'The private area is not configured in this build.'}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-ink">
          {t?.private?.login || 'Private Access'}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-surface py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-soft">
                {t?.private?.password || 'Password'}
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  required
                  className="appearance-none block w-full px-3 py-2 border border-line rounded-md shadow-sm placeholder-muted focus:outline-none focus:ring-accent focus:border-accent"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-300 text-sm">
                {t?.private?.error || 'Incorrect password'}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={checking}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-accent-strong hover:bg-accent disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {checking ? t?.private?.checking || 'Checking...' : t?.private?.submit || 'Enter'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PrivateLogin;
