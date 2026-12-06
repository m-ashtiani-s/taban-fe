import Link from "next/link";
import { docLandingPath } from "@/config/docLandings";
import { IconArrow, IconTranslate } from "@/app/_components/icon/icons";
import { DocGuideListProps } from "./docGuideList.type";

export default function DocGuideList({ landings }: DocGuideListProps) {
	return (
		<ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
			{landings.map((item) => (
				<li key={item.slug}>
					<Link
						href={docLandingPath(item.slug)}
						className="group h-full flex items-center gap-4 bg-white border border-neutral-200 rounded-2xl p-5 hover:border-secondary/50 hover:shadow-lg duration-200"
					>
						<span className="w-11 h-11 rounded-xl bg-primary/5 group-hover:bg-primary flex items-center justify-center shrink-0 duration-200">
							<IconTranslate strokeWidth={0} className="fill-secondary w-6 h-6" />
						</span>
						<span className="peyda font-semibold text-neutral-800 flex-1">{item.keyword}</span>
						<IconArrow width={20} height={20} strokeWidth={0} className="fill-neutral-300 group-hover:fill-secondary -rotate-90 duration-200" />
					</Link>
				</li>
			))}
		</ul>
	);
}
