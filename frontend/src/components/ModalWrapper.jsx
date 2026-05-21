import styles from './Modal.module.css';

export default function ModalWrapper({ title, onClose, closing, children }) {
  return (
    <div
      className={`${styles.overlay} ${closing ? styles.overlayClosing : ''}`}
      onClick={onClose}
    >
      <div
        className={`${styles.modal} ${closing ? styles.modalClosing : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.blob} />
        <div className={styles.blob2} />
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        <h2 className={styles.title}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
