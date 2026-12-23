import { location } from '@/data/site';
import styles from './GoogleMap.module.css';

export default function GoogleMap({ className = '', title = 'Map showing Admire Nutra office in Sector 63, Noida' }) {
  return (
    <div className={`${styles.map} ${className}`.trim()}>
      <iframe
        src={location.embedUrl}
        title={title}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
