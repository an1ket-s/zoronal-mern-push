import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import CompanyLogo from './CompanyLogo';
import LocationIcon from './LocationIcon';
import Button from './Button';
import styles from './CompanyCard.module.css';

export default function CompanyCard({ company }) {
  const navigate = useNavigate();
  const founded = company.foundedOn
    ? new Date(company.foundedOn).toLocaleDateString('en-GB').replace(/\//g, '-')
    : '';

  return (
    <div className={styles.card}>
      <CompanyLogo name={company.name} logoUrl={company.logoUrl} size="md" />
      <div className={styles.info}>
        <h3 className={styles.name}>{company.name}</h3>
        <p className={styles.location}>
          <LocationIcon size={14} /> {company.location}, {company.city}
        </p>
        <div className={styles.rating}>
          <span className={styles.avgRating}>{company.avgRating?.toFixed(1) || '0.0'}</span>
          <StarRating value={company.avgRating || 0} readOnly size="sm" />
          <span className={styles.reviewCount}>{company.reviewCount} Reviews</span>
        </div>
      </div>
      <div className={styles.right}>
        {founded && <span className={styles.founded}>Founded on {founded}</span>}
        <Button variant="dark" onClick={() => navigate(`/company/${company._id}`)}>
          Detail Review
        </Button>
      </div>
    </div>
  );
}
