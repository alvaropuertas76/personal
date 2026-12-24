import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPrivateConfig, lock } from '../utils/privateArea';
import { useLanguage } from '../translations/LanguageContext.jsx';

// Los eventos de día completo llegan solo con fecha (AAAA-MM-DD)
const formatStart = ({ dateTime, date }, locale) =>
  dateTime
    ? new Date(dateTime).toLocaleString(locale, { dateStyle: 'full', timeStyle: 'short' })
    : new Date(`${date}T00:00:00`).toLocaleDateString(locale, { dateStyle: 'full' });

function PrivateCalendar() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    const config = getPrivateConfig();
    if (!config) {
      navigate('/private', { replace: true });
      return;
    }

    const controller = new AbortController();

    const loadEvents = async () => {
      const params = new URLSearchParams({
        key: config.apiKey,
        timeMin: new Date().toISOString(),
        maxResults: '100',
        singleEvents: 'true',
        orderBy: 'startTime',
      });
      try {
        const response = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(config.calendarId)}/events?${params}`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        setEvents(data.items ?? []);
        setLoading(false);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error('Error al cargar el calendario:', err.message);
        setError(true);
        setLoading(false);
      }
    };

    loadEvents();
    return () => controller.abort();
  }, [navigate]);

  const handleLogout = () => {
    lock();
    navigate('/private', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent mb-4"></div>
          <p>{t?.private?.loading || 'Loading calendar...'}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="bg-red-500/15 border border-red-400 text-red-300 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{t?.private?.calendarError || 'Error loading calendar'}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center mb-8">
          {t?.private?.calendar || 'Training Calendar'}
        </h1>
        
        <div className="bg-surface shadow overflow-hidden sm:rounded-md">
          {events.length === 0 && (
            <p className="px-4 py-8 text-center text-muted">
              {t?.private?.empty || 'No upcoming events.'}
            </p>
          )}
          <ul className="divide-y divide-line">
            {events.map((event) => (
              <li key={event.id} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-ink">
                      {event.summary}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {formatStart(event.start, language)}
                    </p>
                  </div>
                  {event.description && (
                    <p className="mt-1 text-sm text-muted max-w-xl">
                      {event.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-raised text-ink rounded-lg hover:bg-line transition-colors"
          >
            {t?.private?.logout || 'Log out'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PrivateCalendar;
