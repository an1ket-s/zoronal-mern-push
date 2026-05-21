import { useId } from "react";

export default function LocationIcon({ size = 18, gradient = false }) {
	const uid = useId();
	const gradId = `pg${uid.replace(/[^a-zA-Z0-9]/g, "")}`;
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			style={{ flexShrink: 0 }}
		>
			{gradient ? (
				<>
					<defs>
						<linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" stopColor="#a855f7" />
							<stop offset="100%" stopColor="#4338ca" />
						</linearGradient>
					</defs>
					<path
						d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
						stroke={`url(#${gradId})`}
						strokeWidth="1.8"
						strokeLinejoin="round"
					/>
					<circle cx="12" cy="9" r="2.5" stroke={`url(#${gradId})`} strokeWidth="1.5" />
				</>
			) : (
				<>
					<path
						d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
						stroke="#9ca3af"
						strokeWidth="1.8"
						strokeLinejoin="round"
					/>
					<circle cx="12" cy="9" r="2.5" stroke="#9ca3af" strokeWidth="1.5" />
				</>
			)}
		</svg>
	);
}
