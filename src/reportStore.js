// Simple client-side report store using localStorage
const STORE_KEY = 'reports_v1';

export function getReports() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addReport(report) {
  const existing = getReports();
  const withId = { ...report, id: `R-${Date.now()}` };
  const next = [withId, ...existing].slice(0, 200);
  localStorage.setItem(STORE_KEY, JSON.stringify(next));
  // Broadcast to other tabs/components
  try {
    window.dispatchEvent(new CustomEvent('reports:update', { detail: withId }));
  } catch {}
  return withId;
}

export function subscribeReports(callback) {
  const onCustom = (e) => callback(e.detail || null);
  const onStorage = (e) => {
    if (e.key === STORE_KEY) callback(null);
  };
  window.addEventListener('reports:update', onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener('reports:update', onCustom);
    window.removeEventListener('storage', onStorage);
  };
}


