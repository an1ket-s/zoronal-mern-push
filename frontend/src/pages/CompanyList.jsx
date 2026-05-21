import { useState, useEffect, useCallback } from "react";
import { getCompanies } from "../services/api";
import CompanyCard from "../components/CompanyCard";
import AddCompanyModal from "../components/AddCompanyModal";
import LocationIcon from "../components/LocationIcon";
import Button from "../components/Button";
import SortDropdown from "../components/SortDropdown";
import Loader from "../components/Loader";
import styles from "./CompanyList.module.css";

const SORT_OPTIONS = [
  { value: "name", label: "Name" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "rating_desc", label: "Top Rated" },
];

export default function CompanyList() {
	const [companies, setCompanies] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showModal, setShowModal] = useState(false);
	const [search, setSearch] = useState("");
	const [sort, setSort] = useState("name");

	const fetchCompanies = useCallback(async () => {
		setLoading(true);
		try {
			const params = {};
			if (search) params.search = search;
			if (sort) params.sort = sort;
			const { data } = await getCompanies(params);
			setCompanies(data);
		} catch {
			setCompanies([]);
		} finally {
			setLoading(false);
		}
	}, [search, sort]);

	useEffect(() => {
		fetchCompanies();
	}, [fetchCompanies]);

	const handleFind = (e) => {
		e.preventDefault();
		fetchCompanies();
	};

	return (
		<div className={styles.page}>
			<div className={styles.filterBar}>
				<form className={styles.filterLeft} onSubmit={handleFind}>
					<div className={styles.cityField}>
						<label className={styles.cityLabel}>Select City</label>
						<div className={styles.cityInput}>
							<input
								className={styles.input}
								placeholder="Search by city or company..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
							/>
							<span className={styles.pinIcon}>
								<LocationIcon size={18} gradient />
							</span>
						</div>
					</div>
					<Button variant="primary" type="submit">Find Company</Button>
				</form>
				<Button variant="primary" onClick={() => setShowModal(true)}>+ Add Company</Button>
				<SortDropdown
					label="Sort:"
					value={sort}
					onChange={(e) => setSort(e.target.value)}
					options={SORT_OPTIONS}
				/>
			</div>

			<hr style={{ marginBottom: 20, borderColor: "#e9e9e9", borderTop: "1px solid #e9e9e9", borderBottom: "none" }} />

			<div className={styles.content}>
				{loading ? (
					<Loader />
				) : (
					<>
						<p className={styles.resultCount}>Result Found: {companies.length}</p>
						{companies.length === 0 ? (
							<p className={styles.msg}>No companies found. Be the first to add one!</p>
						) : (
							<div className={styles.list}>
								{companies.map((c) => (
									<CompanyCard key={c._id} company={c} />
								))}
							</div>
						)}
					</>
				)}
			</div>

			{showModal && (
				<AddCompanyModal onClose={() => setShowModal(false)} onSuccess={fetchCompanies} />
			)}
		</div>
	);
}
