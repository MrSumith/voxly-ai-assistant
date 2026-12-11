import { useEffect, useState } from "react";
import { checkBackendHealth, type HealthResponse } from "./services/api";

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkBackendHealth()
      .then(setHealth)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <section className="rounded-2xl bg-white shadow-lg p-8 max-w-lg w-full">
        <h1 className="text-3xl font-bold text-slate-900">
          Voxly AI Assistant
        </h1>

        <p className="mt-2 text-slate-500">
          Phase 0 — Infrastructure connectivity test
        </p>

        {health && (
          <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-800">
            <p className="font-semibold">Backend connected successfully</p>
            <p className="text-sm mt-2">Status: {health.status}</p>
            <p className="text-sm">Application: {health.application}</p>
            <p className="text-sm">Version: {health.version}</p>
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
            Backend connection failed: {error}
          </div>
        )}

        {!health && !error && (
          <p className="mt-6 text-slate-500">Connecting to backend...</p>
        )}
      </section>
    </main>
  );
}

export default App;