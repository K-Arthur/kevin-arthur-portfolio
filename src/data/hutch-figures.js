/**
 * Hutch case study figures.
 *
 * Each entry points at a real capture in `public/images/case-studies/hutch/`
 * with its caption and alt text. An empty `src` would keep a captioned
 * placeholder, but all eight figures now have real captures.
 */
export const HUTCH_FIGURES = {
  'desktop-chat': {
    src: '/images/case-studies/hutch/desktop-chat.png',
    caption: 'The Hutch desktop app with a chat open and an approval card waiting',
    alt: 'Hutch desktop app in dark mode showing a chat with an approval card waiting to run the shell command echo /tmp/Hutch/plan.txt, with Approve once, Approve class, and Deny actions',
  },
  'figma-quick-start': {
    src: '/images/case-studies/hutch/figma-quick-start.webp',
    caption: 'Figma frames for connecting an AI service and picking a local model next to the built screens',
    alt: 'Figma frames for the Hutch AI service connection and local model picker beside the built quick start and setup screens',
  },
  'quick-start': {
    src: '/images/case-studies/hutch/quick-start.png',
    caption: 'The quick start with the starting points and the starter model',
    alt: 'Hutch desktop app in dark mode on the quick start screen with four starting points, the free local starter model note, and the Start button',
  },
  'practice-approval': {
    src: '/images/case-studies/hutch/practice-approval.png',
    caption: 'The practice approval card in the inbox',
    alt: 'Hutch desktop app showing the Approvals inbox with a practice approval card waiting to write practice.txt, with Approve once, Approve class, and Deny actions',
  },
  'telegram-refusal': {
    src: '/images/case-studies/hutch/telegram-refusal.png',
    caption: 'A Telegram chat showing the refusal after a "yes" reply',
    alt: 'Telegram chat in dark mode with the Hutch Demo bot: an approval notice for echo /tmp/Hutch/plan.txt, a yes reply, and Hutch answering that approvals are decided on the desktop or phone approval surface, not in this channel',
  },
  'desktop-approval': {
    src: '/images/case-studies/hutch/desktop-approval.webp',
    caption: 'The same approval waiting in the desktop app',
    alt: 'Hutch desktop app in dark mode on the Approvals page with the same waiting approval card for echo /tmp/Hutch/plan.txt, with Approve once, Approve class, and Deny actions',
  },
  'appimage-setup': {
    src: '/images/case-studies/hutch/appimage-setup.png',
    caption: 'The AppImage opened from a fresh home folder, with setup showing',
    alt: 'Terminal launch line for Hutch_0.1.0_amd64.AppImage above the Hutch desktop app in dark mode showing the Setup quick start screen with four starting points and the starter model note',
  },
  'linux-checksums': {
    src: '/images/case-studies/hutch/linux-checksums.png',
    caption: 'The Linux installer files with their checksums',
    alt: 'Terminal in dark mode showing the Hutch Linux installer files, their SHA-256 checksums, and an OK checksum verification',
  },
};
