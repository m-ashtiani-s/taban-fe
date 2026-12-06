import { ReactNode } from "react";
import { DocLandingSection } from "@/types/docLanding.type";
import { SectionGroup } from "../../_utils/groupSections";

export type DocSectionCardProps = {
	group: SectionGroup;
	highlighted?: boolean;
	/** متن و ویجت هر بخش را صفحه می‌سازد، چون ویجت‌ها (قیمت، نمونه، فهرست راهنماها) مخصوص هر صفحه‌اند */
	renderBody: (section: DocLandingSection) => ReactNode;
};
