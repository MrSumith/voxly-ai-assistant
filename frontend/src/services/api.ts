export interface HealthResponse {
  status: string;
  application: string;
  version: string;
}

export async function checkBackendHealth(): Promise<HealthResponse> {
  const response = await fetch("/health");

  if (!response.ok) {
    throw new Error(`Backend returned HTTP ${response.status}`);
  }

  return response.json();
}