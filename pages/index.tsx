import React from "react";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import CVLayout from "@/components/layout/CVLayout";
import ContactDetails from "@/components/ContactDetails";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import OwnProjects from "@/components/OwnProjects";
import WorkExperience from "@/components/WorkExperience";
import Skills from "@/components/Skills";
import CVFunFactFooter from "@/components/CVFunFactFooter";

const Home: React.FC = () => {
	const { t, i18n } = useTranslation();
	const currentLanguage = i18n.language;

	return (
		<CVLayout
			pageTitle="CV"
			documentTitle={`${t("document.name")}_${currentLanguage.toUpperCase()}`}
			fullName={t("title.fullName")}
			subTitle={t("title.subTitle")}
			leftColumn={
				<>
					<ContactDetails />
					<Education style={{ marginTop: "1em" }} />
					<Languages style={{ marginTop: "1em" }} />
					<OwnProjects style={{ marginTop: "1em" }} />
				</>
			}
			rightColumn={
				<>
					{/*<AboutMe />*/}
					<WorkExperience detailed />
					<Skills style={{ marginTop: "1em" }} />
				</>
			}
			footer={
				<CVFunFactFooter />
			}
		/>
	);
};

export const getServerSideProps = async (context: any) => {
	const { locale } = context;
	return {
		props: {
			...(await serverSideTranslations(locale ?? "en", ["common"])),
		},
	};
};

export default Home;