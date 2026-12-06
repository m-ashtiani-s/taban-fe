import { DocLandingSection } from "@/types/docLanding.type";

/** هر H2 با H3های زیرش یک کارت می‌شود تا صفحه‌ی بلند ریتم و نقطه‌ی توقف داشته باشد */
export type SectionGroup = { id: string; heading: DocLandingSection; children: DocLandingSection[] };

export function groupSections(sections: DocLandingSection[]): SectionGroup[] {
	const groups: SectionGroup[] = [];
	sections.forEach((section) => {
		const last = groups[groups.length - 1];
		if (section.level === 3 && last) last.children.push(section);
		else groups.push({ id: `bakhsh-${groups.length + 1}`, heading: section, children: [] });
	});
	return groups;
}
