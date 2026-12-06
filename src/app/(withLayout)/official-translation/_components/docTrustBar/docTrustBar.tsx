import { ReactNode } from "react";
import { DOC_LANDING_TRUST_POINTS } from "@/config/docLandings";
import { IconGuarantee, IconJustice, IconMoney, IconTruck } from "@/app/_components/icon/icons";

const TRUST_ICONS: Record<(typeof DOC_LANDING_TRUST_POINTS)[number]["icon"], ReactNode> = {
	justice: <IconJustice viewBox="0 0 48 48" width={26} height={26} className="fill-secondary stroke-0" />,
	guarantee: <IconGuarantee width={24} height={24} className="stroke-secondary" />,
	money: <IconMoney width={24} height={24} className="stroke-secondary" />,
	truck: <IconTruck width={24} height={24} className="stroke-secondary" />,
};

export default function DocTrustBar() {
	return (
		<div className="container max-lg:px-4 relative z-20 -mt-16">
			<ul className="grid grid-cols-4 max-lg:grid-cols-2 bg-white rounded-3xl shadow-[0_20px_50px_-24px_rgba(26,48,71,0.35)] border border-neutral-100 divide-x divide-x-reverse divide-neutral-100 max-lg:divide-x-0">
				{DOC_LANDING_TRUST_POINTS.map((point) => (
					<li key={point.title} className="flex items-center gap-3 px-6 py-5 max-lg:flex-col max-lg:text-center max-lg:gap-2 max-lg:px-3 max-lg:py-4">
						<span className="w-11 h-11 rounded-2xl bg-suppliment flex items-center justify-center shrink-0">{TRUST_ICONS[point.icon]}</span>
						<span className="flex flex-col min-w-0 max-lg:items-center">
							<span className="peyda font-bold text-primary text-[15px] max-lg:text-sm">{point.title}</span>
							<span className="text-xs text-neutral-500 leading-5">{point.desc}</span>
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}
