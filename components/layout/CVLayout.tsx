import React, { useEffect, useMemo, useRef } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useReactToPrint } from "react-to-print";

interface CVLayoutProps {
	pageTitle: string;
	documentTitle: string;
	fullName: string;
	subTitle: string;
	leftColumn: React.ReactNode;
	rightColumn: React.ReactNode;
	footer?: React.ReactNode;
}

const CVLayout: React.FC<CVLayoutProps> = ({
	pageTitle, documentTitle, fullName, subTitle, leftColumn, rightColumn, footer,
}) => {
	const router = useRouter();
	const contentRef = useRef<HTMLDivElement>(null);
	const shouldAutoPrint = router.query.autoprint === "1";
	const printAllUrls = useMemo(() => ([
		"/en?autoprint=1",
		"/nl?autoprint=1",
		"/en/student?autoprint=1",
		"/nl/student?autoprint=1",
	]), []);

	const handleSinglePrint = useReactToPrint({
		contentRef,
		documentTitle,
		onAfterPrint: () => {
			if (shouldAutoPrint && window.opener) {
				window.close();
			}
		},
	});

	const handlePrintAll = () => {
		printAllUrls.forEach((url) => {
			window.open(url, "_blank");
		});
	};

	useEffect(() => {
		if (!router.isReady || !shouldAutoPrint) {
			return;
		}

		const timeoutId = window.setTimeout(() => {
			handleSinglePrint();
		}, 250);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [handleSinglePrint, router.isReady, shouldAutoPrint]);

	return (
		<>
			<Head>
				<title>{pageTitle}</title>
			</Head>

			<div style={{ backgroundColor: "#525659", minHeight: "100vh", padding: "2rem 0", position: "relative" }}>
				<div style={{ position: "absolute", top: 0, right: 0, padding: "1rem", display: "inline-grid", gap: "0.75rem" }}>
					<button
						onClick={handleSinglePrint}
						className="cursor-pointer rounded bg-[#4472C4] px-4 py-2 text-white shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-[-0.25em] hover:bg-[#3E68B8] hover:shadow-md active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4472C4] focus-visible:ring-offset-2"
					>
						<i className="fas fa-print mr-1" aria-hidden="true" /> Print
					</button>
					<button
						onClick={handlePrintAll}
						className="cursor-pointer rounded bg-[#4472C4] px-4 py-2 text-white shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-[-0.25em] hover:bg-[#3E68B8] hover:shadow-md active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4472C4] focus-visible:ring-offset-2"
					>
						<i className="fas fa-download mr-1" aria-hidden="true" /> Print all
					</button>
				</div>
				<main
					ref={contentRef}
					style={{
						width: "210mm",
						height: "297mm",
						margin: "0 auto",
						padding: "2em",
						backgroundColor: "#ffffff",
						boxSizing: "border-box",
						boxShadow: "0 0 2em rgba(0, 0, 0, 0.1)",
						display: "flex",
						flexDirection: "column",
					}}
				>
					{/* Header */}
					<h1>{fullName}</h1>
					<hr style={{ borderColor: "#4472C4" }} />
					<h2>{subTitle}</h2>

					{/* Two-Column Grid */}
					<div
						style={{
							display: "flex",
							flexDirection: "row",
							gap: "0.5em",
							marginTop: "2em",
							alignItems: "stretch",
						}}
					>
						{/* Left Column */}
						<div style={{ flex: 1, width: "50%" }}>
							{leftColumn}
						</div>

						{/* Vertical Divider */}
						<div
							style={{
								width: "0px",
								borderLeft: "1px solid #4472C4",
								margin: "0 1em",
							}}
						/>

						{/* Right Column */}
						<div style={{ flex: 1, width: "50%" }}>
							{rightColumn}
						</div>
					</div>
					<div style={{ flex: 1 }} />
					<footer style={{ marginTop: "auto" }}>
						{footer}
					</footer>
				</main>
			</div>

			<script src="https://kit.fontawesome.com/38d9b77779.js" crossOrigin="anonymous" />
		</>
	);
};

export default CVLayout;