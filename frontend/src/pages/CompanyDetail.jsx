import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
	getCompany,
	getReviews,
	likeReview,
	dislikeReview,
} from "../services/api";
import StarRating from "../components/StarRating";
import ReviewCard from "../components/ReviewCard";
import AddReviewModal from "../components/AddReviewModal";
import CompanyLogo from "../components/CompanyLogo";
import LocationIcon from "../components/LocationIcon";
import Button from "../components/Button";
import SortDropdown from "../components/SortDropdown";
import Loader from "../components/Loader";
import styles from "./CompanyDetail.module.css";

const SORT_OPTIONS = [
	{ value: "date_desc", label: "Newest" },
	{ value: "date_asc", label: "Oldest" },
	{ value: "rating_desc", label: "Highest Rating" },
	{ value: "rating_asc", label: "Lowest Rating" },
	{ value: "likes", label: "Most Liked" },
	{ value: "dislikes", label: "Most Disliked" },
];

export default function CompanyDetail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [company, setCompany] = useState(null);
	const [reviewData, setReviewData] = useState({
		reviews: [],
		avgRating: 0,
		total: 0,
	});
	const [loading, setLoading] = useState(true);
	const [showModal, setShowModal] = useState(false);
	const [sort, setSort] = useState("date_desc");

	const fetchCompany = useCallback(async () => {
		try {
			const { data } = await getCompany(id);
			setCompany(data);
		} catch {
			navigate("/");
		}
	}, [id, navigate]);

	const fetchReviews = useCallback(async () => {
		try {
			const { data } = await getReviews(id, { sort });
			setReviewData(data);
		} catch {
			setReviewData({ reviews: [], avgRating: 0, total: 0 });
		}
	}, [id, sort]);

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			await Promise.all([fetchCompany(), fetchReviews()]);
			setLoading(false);
		};
		load();
	}, [fetchCompany, fetchReviews]);

	const handleLike = async (reviewId) => {
		try {
			const { data: updated } = await likeReview(id, reviewId);
			setReviewData((prev) => ({
				...prev,
				reviews: prev.reviews.map((r) => (r._id === reviewId ? updated : r)),
			}));
		} catch {}
	};

	const handleDislike = async (reviewId) => {
		try {
			const { data: updated } = await dislikeReview(id, reviewId);
			setReviewData((prev) => ({
				...prev,
				reviews: prev.reviews.map((r) => (r._id === reviewId ? updated : r)),
			}));
		} catch {}
	};

	if (loading) return <Loader />;
	if (!company) return null;

	const founded = company.foundedOn
		? new Date(company.foundedOn)
				.toLocaleDateString("en-GB")
				.replace(/\//g, "-")
		: "";

	return (
		<div className={styles.page}>
			<div className={styles.card}>
				{/* ── Top: Company details ── */}
				<div className={styles.companyHeader}>
					<CompanyLogo
						name={company.name}
						logoUrl={company.logoUrl}
						size="lg"
					/>
					<div className={styles.companyInfo}>
						<h2 className={styles.companyName}>{company.name}</h2>
						<p className={styles.location}>
							<LocationIcon size={14} /> {company.location}, {company.city}
						</p>
						<div className={styles.ratingRow}>
							<span className={styles.avgRating}>
								{reviewData.avgRating.toFixed(1)}
							</span>
							<StarRating value={reviewData.avgRating} readOnly size="md" />
							<span className={styles.reviewCount}>
								{reviewData.total} Reviews
							</span>
						</div>
					</div>
					<div className={styles.headerRight}>
						{founded && (
							<span className={styles.founded}>Founded on {founded}</span>
						)}
						<Button variant="primary" onClick={() => setShowModal(true)}>
							+ Add Review
						</Button>
					</div>
				</div>

				<hr className={styles.divider} />

				{/* ── Bottom: Reviews ── */}
				<div className={styles.reviewsSection}>
					<div className={styles.reviewsHeader}>
						<p className={styles.resultCount}>
							Result Found: {reviewData.total}
						</p>
						<SortDropdown
							label="Sort by:"
							value={sort}
							onChange={(e) => setSort(e.target.value)}
							options={SORT_OPTIONS}
						/>
					</div>

					{reviewData.reviews.length === 0 ? (
						<p className={styles.emptyMsg}>
							No reviews yet. Be the first to review!
						</p>
					) : (
						<div className={styles.list}>
							{reviewData.reviews.map((r) => (
								<ReviewCard
									key={r._id}
									review={r}
									onLike={handleLike}
									onDislike={handleDislike}
								/>
							))}
						</div>
					)}
				</div>
			</div>

			{showModal && (
				<AddReviewModal
					companyId={id}
					onClose={() => setShowModal(false)}
					onSuccess={() => {
						fetchReviews();
						fetchCompany();
					}}
				/>
			)}
		</div>
	);
}
