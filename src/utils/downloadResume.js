export const RESUME_PDF_URL = '/Dharmraj-Patil-Resume.pdf';
export const RESUME_PDF_FILENAME = 'Dharmraj-Patil-Resume.pdf';

/**
 * Triggers a direct browser download of Dharmraj Patil's resume PDF
 * and dispatches a global toast notification event.
 */
export function downloadResume(onNotify) {
  const link = document.createElement('a');
  link.href = RESUME_PDF_URL;
  link.download = RESUME_PDF_FILENAME;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  const message = 'Resume downloaded';
  if (typeof onNotify === 'function') {
    onNotify(message);
  }
  window.dispatchEvent(new CustomEvent('portfolio:toast', { detail: message }));
}
