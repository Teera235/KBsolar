// Web address of the Google Sheet script that keeps a second copy of every enquiry and alerts the team on LINE.
// Setup: docs/lead-backup. Empty = off, and the form works by email alone.
export const LEAD_BACKUP_URL = 'https://script.google.com/macros/s/AKfycbyZbTUny6ldo1pKqaD5rBbIuqKqngrNzrFu23sETdJLjyBSEl-Ba4RwhVD3q0p3qA7s/exec';

/** Saves the enquiry in the sheet. Resolves to true only when the script confirms it was saved. */
export async function backupLead(lead) {
  if (!LEAD_BACKUP_URL) return false;
  try {
    // A plain string body is sent as text/plain, which the script can receive from another site.
    // keepalive lets it finish if the visitor closes the page.
    const res = await fetch(LEAD_BACKUP_URL, {
      method: 'POST',
      body: JSON.stringify(lead),
      keepalive: true,
      signal: AbortSignal.timeout?.(20000),
    });
    return (await res.json()).ok === true;
  } catch (err) {
    console.error('Lead backup error:', err);
    return false;
  }
}
