import { cms } from './wordpress';

export const tokenPattern = /^[a-f0-9]{64}$/;
export async function bridge(action: 'read' | 'exchange', token: string) {
  const response = await fetch(new URL(`/wp-json/mokopcb/v1/${action}`, cms), { method: 'POST', cache: 'no-store',
    redirect: 'error', signal: AbortSignal.timeout(12000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });
  if ([401, 403].includes(response.status)) return null;
  const data = await response.json();
  if (response.status === 404 && data.code === 'missing') return null;
  if (!response.ok) throw new Error(`WordPress preview bridge: HTTP ${response.status} (${action})`);
  return data;
}
