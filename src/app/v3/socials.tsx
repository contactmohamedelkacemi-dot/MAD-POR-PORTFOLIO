import { site } from "@/data/site";

const marks = {
  GitHub: <path d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.53v-2.1c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.69.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.21.92.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.35.75 1.01.75 2.04v3.06c0 .29.2.63.76.53A11 11 0 0 0 12 1Z"/>,
  LinkedIn: <><circle cx="4.1" cy="4.2" r="2.3"/><path d="M2 8h4.2v14H2zm7 0h4v1.9C16.2 5.7 22 7.4 22 13v9h-4.2v-7.6c0-4.3-4.6-4-4.6 0V22H9Z"/></>,
  X: <path fillRule="evenodd" d="M2 2h6.4l5.1 6.9L19.6 2H22l-7.4 8.4L22.9 22h-6.4l-5.7-7.8L4 22H1.5l8.2-9.3Zm3.4 1.8 12 16.4h2.1L7.5 3.8Z"/>,
  Instagram: <><g fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.8"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="18" cy="6" r="1.35"/></>,
  Discord: <path fillRule="evenodd" d="M5 4.6 9 3l.7 1.5a17 17 0 0 1 4.6 0L15 3l4 1.6c2.7 3.8 4.1 8 4.2 12.6-1.8 1.6-3.7 2.6-6.1 3.3l-1.4-2.2 2.5-1.4-.6-.6a12.5 12.5 0 0 1-11.2 0l-.6.6 2.5 1.4-1.4 2.2C4.5 19.8 2.6 18.8.8 17.2.9 12.6 2.3 8.4 5 4.6ZM8.4 10a1.9 2.2 0 1 0 0 4.4 1.9 2.2 0 1 0 0-4.4Zm7.2 0a1.9 2.2 0 1 0 0 4.4 1.9 2.2 0 1 0 0-4.4Z"/>,
};

export default function Socials() {
  return <div className="press-links">
    {site.socials.map(({label, href}) => (
      <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{marks[label as keyof typeof marks]}</svg>
      </a>
    ))}
  </div>;
}
