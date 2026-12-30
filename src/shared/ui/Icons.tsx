import type { SVGProps } from "react";

/// Information

export const ShieldIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export const BannerIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M7 15h0M2 9.5h20" />
  </svg>
);

export const HeartBoxIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M12 16.5l-4.2-4.2a2.8 2.8 0 0 1 4-4l.2.2.2-.2a2.8 2.8 0 0 1 4 4L12 16.5z" />
  </svg>
);



/// Tools


export const NewsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 9.5h20" />
    <path d="M7 15h.01" />
  </svg>
);

export const WindowsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="8" y="8" width="13" height="13" rx="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

export const ImageIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);



/// Ru Sites


export const MailRuIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 32 32"
    fill="none"
    {...props}
  >
    <rect width="32" height="32" rx="6" fill="#0077FF" />
    <path
      fill="#FFFFFF"
      d="M19.008 16A3.01 3.01 0 0 1 16 19.008 3.01 3.01 0 0 1 12.992 16 3.01 3.01 0 0 1 16 12.992 3.01 3.01 0 0 1 19.008 16M16 6C10.486 6 6 10.486 6 16s4.486 10 10 10c2.02 0 3.968-.601 5.633-1.74l.029-.02-1.348-1.566-.022.015A7.9 7.9 0 0 1 16 23.95c-4.384 0-7.95-3.566-7.95-7.95S11.616 8.05 16 8.05s7.95 3.566 7.95 7.95a8 8 0 0 1-.187 1.709c-.252 1.032-.974 1.348-1.517 1.306-.545-.044-1.183-.433-1.188-1.384V16A5.063 5.063 0 0 0 16 10.942 5.063 5.063 0 0 0 10.942 16 5.063 5.063 0 0 0 16 21.058c1.355 0 2.626-.53 3.584-1.493a3.25 3.25 0 0 0 2.767 1.504c.727 0 1.448-.243 2.03-.685.599-.455 1.046-1.113 1.294-1.903.04-.128.112-.42.113-.422l.001-.01C25.935 17.413 26 16.78 26 16c0-5.514-4.486-10-10-10"
    />
  </svg>
);

export const YandexIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <rect width="18" height="18" rx="3.4" fill="#FC3F1D" />
    <path
      fill="#FFFFFF"
      d="M11.823 14h-1.748V5.354h-.778c-1.428 0-2.176.713-2.176 1.779 0 1.209.516 1.769 1.583 2.482l.879.593-2.527 3.79h-1.88l2.275-3.384C6.143 9.68 5.407 8.769 5.407 7.23 5.407 5.308 6.747 4 9.284 4h2.527v9.997h.012z"
    />
  </svg>
);
