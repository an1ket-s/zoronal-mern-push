import { useState } from 'react';
import { createCompany } from '../services/api';
import ModalWrapper from './ModalWrapper';
import Button from './Button';
import styles from './Modal.module.css';

const initial = { name: '', location: '', city: '', foundedOn: '', logoUrl: '', description: '' };
const SAMPLE_LOGO = 'https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png';
const CLOSE_DELAY = 220;

export default function AddCompanyModal({ onClose, onSuccess }) {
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
    if (!form.name || !form.location || !form.city || !form.foundedOn) {
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    try {
      await createCompany(form);
      onSuccess();
      handleClose();
    } catch {
      setError('Failed to add company. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalWrapper title="Add Company" onClose={handleClose} closing={closing}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          <span className={styles.labelText}>Company name <span className={styles.req}>*</span></span>
          <input className={styles.input} name="name" placeholder="Enter..." value={form.name} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Location <span className={styles.req}>*</span></span>
          <input className={styles.input} name="location" placeholder="Select Location" value={form.location} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Founded on <span className={styles.req}>*</span></span>
          <input className={styles.input} name="foundedOn" type="date" value={form.foundedOn} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>City <span className={styles.req}>*</span></span>
          <input className={styles.input} name="city" placeholder="Enter city" value={form.city} onChange={handleChange} />
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Logo URL</span>
          <div className={styles.logoInputRow}>
            <input className={styles.input} name="logoUrl" placeholder="https://..." value={form.logoUrl} onChange={handleChange} />
            <button type="button" className={styles.sampleBtn} onClick={() => setForm({ ...form, logoUrl: SAMPLE_LOGO })}>
              Use Sample
            </button>
          </div>
          {form.logoUrl && (
            <img src={form.logoUrl} alt="Logo preview" className={styles.logoPreview}
              onError={(e) => { e.target.style.display = 'none'; }}
              onLoad={(e) => { e.target.style.display = 'block'; }}
            />
          )}
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Description</span>
          <textarea className={styles.textarea} name="description" placeholder="Brief description of the company..." value={form.description} onChange={handleChange} rows={3} />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <Button variant="save" type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </form>
    </ModalWrapper>
  );
}
