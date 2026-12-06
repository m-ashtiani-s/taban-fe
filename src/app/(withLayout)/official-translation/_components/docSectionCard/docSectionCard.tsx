import { Fragment } from "react";
import { DocLandingSection } from "@/types/docLanding.type";
import LandingPhoto from "../landingPhoto/landingPhoto";
import { DocSectionCardProps } from "./docSectionCard.type";

export default function DocSectionCard({ group, highlighted, renderBody }: DocSectionCardProps) {
	const renderPhoto = (section: DocLandingSection) =>
		section.photo && <LandingPhoto photo={section.photo} sizes="(max-width: 1024px) 100vw, 760px" className="rounded-2xl mb-6" />;

	return (
		<section
			id={group.id}
			className={`scroll-mt-28 bg-white rounded-3xl border p-8 max-lg:p-5 ${highlighted ? "border-secondary/40 ring-4 ring-secondary/10" : "border-neutral-100"}`}
		>
			<h2 className="peyda text-primary font-extrabold text-[26px] max-lg:text-xl leading-snug mb-5">{group.heading.heading}</h2>
			{renderPhoto(group.heading)}
			<div className="doc-prose">
				{renderBody(group.heading)}
				{group.children.map((child) => (
					<Fragment key={child.heading}>
						<h3>{child.heading}</h3>
						{renderPhoto(child)}
						{renderBody(child)}
					</Fragment>
				))}
			</div>
		</section>
	);
}
