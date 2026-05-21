import { useId } from 'react';
import styles from './StarRating.module.css';

const LABELS = ['Terrible', 'Bad', 'Okay', 'Good', 'Excellent'];

// Star SVG path centered in a 24x24 viewBox
const STAR_PATH = 'M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26Z';

function StarIcon({ fill = 'full', uid, index }) {
  const gradId = `half-${uid}-${index}`;

  if (fill === 'half') {
    return (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={styles.starSvg}>
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="50%" stopColor="var(--star)" />
            <stop offset="50%" stopColor="#ddd" />
          </linearGradient>
        </defs>
        <path d={STAR_PATH} fill={`url(#${gradId})`} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={styles.starSvg}>
      <path d={STAR_PATH} fill={fill === 'full' ? 'var(--star)' : '#ddd'} />
    </svg>
  );
}

function getFill(value, index) {
  if (value >= index) return 'full';
  if (value >= index - 0.5) return 'half';
  return 'empty';
}

export default function StarRating({ value, onChange, readOnly = false, size = 'md' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  return (
    <div className={`${styles.stars} ${styles[size]}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={styles.starWrap}
          onClick={() => !readOnly && onChange && onChange(star)}
          style={{ cursor: readOnly ? 'default' : 'pointer' }}
        >
          <StarIcon
            fill={readOnly ? getFill(value, star) : (star <= value ? 'full' : 'empty')}
            uid={uid}
            index={star}
          />
        </span>
      ))}
      {!readOnly && value > 0 && (
        <span className={styles.label}>{LABELS[value - 1]}</span>
      )}
    </div>
  );
}
