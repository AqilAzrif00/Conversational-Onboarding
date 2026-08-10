// Outlined high-fit badge — 8px padding, 16px icon, gradient border + label.

import { Box } from 'braid-design-system';
import { useId } from 'react';

import * as styles from './HighFitBadge.css.js';

interface HighFitBadgeProps {
  /** Defaults to design-standard “High-fit” label */
  label?: string;
  /** Match Braid `Badge` inline alignment when nested in body text */
  inline?: boolean;
}

/** Approximate 12px SeekSans medium width for SVG viewBox sizing */
function labelWidth(text: string): number {
  return Math.ceil(text.length * 6.75 + 2);
}

function HighFitIcon({ gradientId }: { gradientId: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={16}
      height={16}
      focusable="false"
      aria-hidden
      className={styles.icon}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="0%">
          <stop offset="0%" stopColor="#E60278" />
          <stop offset="100%" stopColor="#7F35A9" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradientId})`}
        d="M19 8c0-3.9-3.1-7-7-7S5 4.1 5 8c0 2 .8 3.8 2.2 5.1L6 21.9c-.1.4.1.8.4 1 .3.2.7.2 1.1 0l4.5-2.7 4.5 2.7c.1.1.3.1.5.1s.4-.1.5-.2c.3-.2.5-.6.4-1L16.7 13c1.5-1.2 2.3-3 2.3-5zM7 8c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm8.7 12.1-3.2-1.9c-.3-.2-.7-.2-1 0l-3.2 1.9.7-5.8c.9.4 1.9.7 3 .7s2.1-.2 3-.7l.7 5.8z"
      />
    </svg>
  );
}

function HighFitLabel({
  label,
  gradientId,
}: {
  label: string;
  gradientId: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={labelWidth(label)}
      height={17}
      overflow="visible"
      aria-hidden
      className={styles.labelSvg}
    >
      <text
        x={0}
        y={12.5}
        fill={`url(#${gradientId})`}
        className={styles.labelText}
      >
        {label}
      </text>
    </svg>
  );
}

export function HighFitBadge({
  label = 'High-fit',
  inline = false,
}: HighFitBadgeProps) {
  const gradientId = useId().replace(/:/g, '');

  const className = inline ? `${styles.root} ${styles.inline}` : styles.root;

  return (
    <Box component="span" className={className} title={label}>
      <span className={styles.row}>
        <HighFitIcon gradientId={gradientId} />
        <HighFitLabel label={label} gradientId={gradientId} />
      </span>
    </Box>
  );
}
