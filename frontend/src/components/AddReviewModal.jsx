import { useState } from 'react';
import { createReview } from '../services/api';
import ModalWrapper from './ModalWrapper';
import StarRating from './StarRating';
import Button from './Button';
import styles from './Modal.module.css';

const initial = { fullName: '', subject: '', reviewText: '', rating: 0 };
const CLOSE_DELAY = 220;

export default function AddReviewModal({ companyId, onClose, onSuccess }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, CLOSE_DELAY);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.fullName || !form.subject || !form.reviewText || !form.rating) {
      setError('Please fill in all fields and select a rating.');
      return;
    }
    setLoading(true);
    try {
      await createReview(companyId, form);
      onSuccess();
      handleClose();
    } catch {
      setError('Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalWrapper title="Add Review" onClose={handleClose} closing={closing}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          <span className={styles.labelText}>Full Name</span>
          <input className={styles.input} name="fullName" placeholder="Enter..." value={form.fullName} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Subject</span>
          <input className={styles.input} name="subject" placeholder="Enter..." value={form.subject} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Enter your Review</span>
          <textarea className={styles.textarea} name="reviewText" placeholder="Description" value={form.reviewText} onChange={handleChange} rows={4} />
        </label>
        <div className={styles.ratingRow}>
          <span className={styles.ratingLabel}>Rating</span>
          <StarRating value={form.rating} onChange={(val) => setForm({ ...form, rating: val })} size="lg" />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <Button variant="save" type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </form>
    </ModalWrapper>
  );
}
