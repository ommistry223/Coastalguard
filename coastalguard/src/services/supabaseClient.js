// src/services/supabaseClient.js

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const headers = {
  'apikey': supabaseAnonKey,
  'Authorization': `Bearer ${supabaseAnonKey}`,
  'Content-Type': 'application/json'
};

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    console.error('Supabase API Error:', error);
    throw new Error(error.message || 'An error occurred with the Supabase API.');
  }
  return response.json();
};

export const getThreats = async () => {
  if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.includes('dummy')) {
    console.warn('Supabase credentials are not configured. Returning empty array for threats.');
    return [];
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/threats?select=*`, { headers });
  return handleResponse(response);
};

export const getSensors = async () => {
  if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.includes('dummy')) {
    console.warn('Supabase credentials are not configured. Returning empty array for sensors.');
    return [];
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/sensors?select=*`, { headers });
  return handleResponse(response);
};

export const getAlerts = async () => {
  if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.includes('dummy')) {
    console.warn('Supabase credentials are not configured. Returning empty array for alerts.');
    return [];
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/alerts?select=*&order=timestamp.desc`, { headers });
  return handleResponse(response);
};

export const getAnomalies = async () => {
  if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.includes('dummy')) {
    console.warn('Supabase credentials are not configured. Returning empty array for anomalies.');
    return [];
  }
  const response = await fetch(`${supabaseUrl}/rest/v1/anomalies?select=*`, { headers });
  return handleResponse(response);
};

export const createAlert = async (alertData) => {
    if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey.includes('dummy')) {
        console.warn('Supabase credentials are not configured. Alert not created.');
        return null;
    }
    const response = await fetch(`${supabaseUrl}/rest/v1/alerts`, {
        method: 'POST',
        headers,
        body: JSON.stringify(alertData)
    });
    return handleResponse(response);
};
