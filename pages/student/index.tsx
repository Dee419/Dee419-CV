import React from "react";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import CVLayout from "@/components/layout/CVLayout";
import ContactDetails from "@/components/ContactDetails";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import WorkExperience from "@/components/WorkExperience";

const Student: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language;

  return (
    <CVLayout
      pageTitle="CV Student"
      documentTitle={`${t("document.name")}_STUDENT_${currentLanguage.toUpperCase()}`}
      fullName={t("title.fullName")}
      subTitle={t("title.subTitle")}
      leftColumn={
        <>
          <ContactDetails />
          <Education style={{ marginTop: "1em" }} detailed />
        </>
      }
      rightColumn={
        <>
          {/*<AboutMe />*/}
          <WorkExperience style={{ marginTop: "1em" }} detailed={false} />
          <Languages style={{ marginTop: "1em" }} />
        </>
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

export default Student;