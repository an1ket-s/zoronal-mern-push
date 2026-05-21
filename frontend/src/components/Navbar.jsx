import { Link } from "react-router-dom";
import Button from "./Button";
import styles from "./Navbar.module.css";

export default function Navbar() {
	return (
		<nav className={styles.navbar}>
			<Link to="/" className={styles.logo}>
				<span className={styles.logoIcon}>★</span>
				<span>
					Review<span className={styles.ampersand}>&</span>
					<strong>RATE</strong>
				</span>
			</Link>
			<div className={styles.actions}>
				<div className={styles.searchBar}>
					<input className={styles.searchInput} placeholder="Search..." />
					<span className={styles.searchIcon}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<defs>
								<linearGradient id="searchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
									<stop offset="0%" stopColor="#a855f7" />
									<stop offset="100%" stopColor="#4338ca" />
								</linearGradient>
							</defs>
							<circle cx="11" cy="11" r="7" stroke="url(#searchGrad)" strokeWidth="2.2" />
							<line x1="16.5" y1="16.5" x2="22" y2="22" stroke="url(#searchGrad)" strokeWidth="2.2" strokeLinecap="round" />
						</svg>
					</span>
				</div>
				<Button variant="ghost">SignUp</Button>
				<Button variant="ghost">Login</Button>
			</div>
		</nav>
	);
}
