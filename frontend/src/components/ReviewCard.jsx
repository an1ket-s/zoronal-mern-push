import StarRating from "./StarRating";
import styles from "./ReviewCard.module.css";

function getInitials(name) {
	return name
		.split(" ")
		.map((w) => w[0])
		.join("")
		.toUpperCase()
		.slice(0, 2);
}

export default function ReviewCard({ review, onLike, onDislike }) {
	const date = new Date(review.createdAt);
	const formatted = `${date.toLocaleDateString("en-GB").replace(/\//g, "-")}, ${date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;

	return (
		<div className={styles.card}>
			<div className={styles.header}>
				<div className={styles.left}>
					<div className={styles.avatar}>{getInitials(review.fullName)}</div>
					<div>
						<div className={styles.nameDate}>
							<p className={styles.name}>{review.fullName}</p>
							<p className={styles.date}>{formatted}</p>
						</div>
						{review.subject && (
							<p className={styles.subject}>{review.subject}</p>
						)}
						<p className={styles.text}>{review.reviewText}</p>
						<div className={styles.footer}>
							<button
								className={styles.likeBtn}
								onClick={() => onLike(review._id)}
							>
								👍 {review.likes > 0 ? review.likes : "0"}
							</button>
							<button
								className={styles.dislikeBtn}
								onClick={() => onDislike(review._id)}
							>
								👎 {review.dislikes > 0 ? review.dislikes : "0"}
							</button>
							<button
								className={styles.shareBtn}
								onClick={() => {
									navigator.clipboard.writeText(window.location.href);
								}}
							>
								🔗 Share
							</button>
						</div>
					</div>
				</div>
				<StarRating value={review.rating} readOnly size="sm" />
			</div>
		</div>
	);
}
