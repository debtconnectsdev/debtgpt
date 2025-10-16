import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

export default function ThankYou() {
  const [apiData, setApiData] = useState<any>(null);
  const [logs, setLogs] = useState<Array<{ type: string; message: string; timestamp: string }>>([]);

  useEffect(() => {
    const logEntries: Array<{ type: string; message: string; timestamp: string }> = [];

    const addLog = (type: string, message: string) => {
      const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
      logEntries.push({ type, message, timestamp });
      console[type === 'error' ? 'error' : type === 'warn' ? 'warn' : 'log'](message);
    };

    addLog('log', '=== Thank You Page Loaded ===');
    addLog('log', `Current URL: ${window.location.href}`);

    const storedData = localStorage.getItem('apiResponse');
    addLog('log', `Raw localStorage data: ${storedData || 'null'}`);

    const submissionLogs = localStorage.getItem('submissionLogs');
    if (submissionLogs) {
      try {
        const parsedLogs = JSON.parse(submissionLogs);
        addLog('log', '=== FORM SUBMISSION LOGS ===');
        parsedLogs.forEach((log: any) => {
          logEntries.push(log);
        });
      } catch (error) {
        addLog('error', 'Failed to parse submission logs');
      }
    }

    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        addLog('log', `Parsed API Response: ${JSON.stringify(parsed, null, 2)}`);
        setApiData(parsed);
      } catch (error) {
        addLog('error', `Failed to parse stored API response: ${error}`);
      }
    } else {
      addLog('warn', 'No API response found in localStorage');
    }

    addLog('log', `All localStorage keys: ${Object.keys(localStorage).join(', ')}`);
    addLog('log', '=== Thank You Page Initialization Complete ===');

    setLogs(logEntries);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Thank You!
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          We've received your information and will be in touch soon.
        </p>

        {apiData && (
          <div className="mt-8 text-left bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Submission Details
            </h2>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-medium">Name:</span>{' '}
                {apiData?.data?.ghlInfo?.firstName} {apiData?.data?.ghlInfo?.lastName}
              </p>
              <p>
                <span className="font-medium">Email:</span>{' '}
                {apiData?.data?.ghlInfo?.email}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 text-left bg-gray-900 rounded-lg p-6 max-h-96 overflow-y-auto">
          <h2 className="text-xl font-semibold text-white mb-4">
            Console Logs
          </h2>
          <div className="space-y-1 font-mono text-xs">
            {logs.map((log, index) => (
              <div
                key={index}
                className={`${
                  log.type === 'error'
                    ? 'text-red-400'
                    : log.type === 'warn'
                    ? 'text-yellow-400'
                    : 'text-green-400'
                }`}
              >
                <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                <span className="text-gray-400">{log.type}:</span> {log.message}
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-gray-300">
          <div className="flex justify-center gap-6 text-sm text-gray-600">
            <a href="/terms" className="hover:text-blue-600 transition-colors">
              Terms and Conditions
            </a>
            <span className="text-gray-400">|</span>
            <a href="/privacy" className="hover:text-blue-600 transition-colors">
              Privacy Policy
            </a>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            © 2025 Debt Connects dba journeypdf.com. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
