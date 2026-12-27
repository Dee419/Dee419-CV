import React from "react";
import { Trans, useTranslation } from "next-i18next";

const WorkExperience: React.FC<{ style?: React.CSSProperties, detailed?: boolean }> = ({ style, detailed = false }) => {
	const { t } = useTranslation();

	return (
		<div style={style}>
			<h3>{t("workExperience.title")}</h3>
			<ul className="m-0 list-none p-0">
				<li className="leading-relaxed">
					<Trans i18nKey="workExperience.materialise.description" t={t}>
						<a href={t("workExperience.materialise.url")}>Materialise</a>
					</Trans>
					{detailed && <ul className="list-disc pl-5">
						<li className="font-normal leading-relaxed">
							<Trans
								i18nKey="workExperience.materialise.extra"
								t={t}
								components={[
									<code key="0" className="font-bold" />,
									<code key="1" className="font-bold" />,
									<code key="2" className="font-bold" />,
								]}
							/>
						</li>
					</ul>}
				</li>
				<li className="leading-relaxed">
					<Trans i18nKey="workExperience.internship.description" t={t}>
						<a href={t("workExperience.internship.url")}>Strouwi</a>
					</Trans>
					{detailed && <ul className="list-disc pl-5">
						<li className="font-normal leading-relaxed">
							<Trans
								i18nKey="workExperience.internship.extra"
								t={t}
								components={[
									<code key="0" className="font-bold" />,
									<code key="1" className="font-bold" />,
									<code key="2" className="font-bold" />,
									<code key="3" className="font-bold" />,
								]}
							/>
						</li>
					</ul>}
				</li>
				<li className="leading-relaxed">
					<Trans i18nKey="workExperience.coderdojo.description" t={t}>
						<a href={t("workExperience.coderdojo.url")}>CoderDojo Leuven</a>
					</Trans>
					{detailed && <ul className="list-disc pl-5">
						<li className="font-normal leading-relaxed">
							<Trans
								i18nKey="workExperience.coderdojo.extra"
								t={t}
								components={[
									<a href={t("workExperience.coderdojo.scratchUrl")}>Scratch</a>,
								]}
							/>
						</li>
					</ul>}
				</li>
			</ul>
		</div>
	)
}

export default WorkExperience;