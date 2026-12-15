const RAW_SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://renatuscentre.com').trim();
const RAW_API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const RAW_APPOINTMENT_ENDPOINT = (import.meta.env.VITE_APPOINTMENT_ENDPOINT ?? '').trim();
const RAW_CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function normalizeEndpoint(endpoint: string): string {
  if (!endpoint) return '';
  return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
}

export const ENV = {
  siteUrl: stripTrailingSlash(RAW_SITE_URL || 'https://renatuscentre.com'),
  apiBaseUrl: stripTrailingSlash(RAW_API_BASE_URL),
  endpoints: {
    appointments: normalizeEndpoint(RAW_APPOINTMENT_ENDPOINT),
    contact: normalizeEndpoint(RAW_CONTACT_ENDPOINT),
  },
  requestTimeoutMs: 12000,
  get isAppointmentApiConfigured(): boolean {
    return Boolean(this.apiBaseUrl && this.endpoints.appointments);
  },
  get isContactApiConfigured(): boolean {
    return Boolean(this.apiBaseUrl && this.endpoints.contact);
  },
} as const;
