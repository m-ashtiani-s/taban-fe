import { IconArrow } from "@/app/_components/icon/icons";
import { convertToPersianNumber } from "@/utils/enNumberToPersian";
import { DocTocProps } from "./docToc.type";

export default function DocToc({ items, variant }: DocTocProps) {
	if (variant === "mobile")
		return (
			<details className="lg:hidden group bg-white rounded-2xl border border-neutral-100 px-5">
				<summary className="flex items-center justify-between py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden peyda font-bold text-primary">
					در این صفحه
					<IconArrow width={22} height={22} strokeWidth={0} className="fill-neutral-400 rotate-180 group-open:rotate-0 duration-200" />
				</summary>
				<ol className="pb-4 flex flex-col gap-2.5 text-sm">
					{items.map((item, index) => (
						<li key={item.id}>
							<a href={`#${item.id}`} className="flex gap-2 text-neutral-600 hover:text-secondary">
								<span className="text-secondary peyda">{convertToPersianNumber(index + 1)}.</span>
								{item.title}
							</a>
						</li>
					))}
				</ol>
			</details>
		);

	return (
		<nav aria-label="فهرست مطالب" className="bg-white rounded-3xl border border-neutral-100 p-6">
			<div className="peyda font-bold text-primary mb-4">در این صفحه</div>
			<ol className="flex flex-col gap-1 text-sm">
				{items.map((item, index) => (
					<li key={item.id}>
						<a href={`#${item.id}`} className="flex gap-2.5 rounded-xl px-2 py-2 text-neutral-600 hover:bg-suppliment hover:text-primary duration-200 leading-6">
							<span className="text-secondary peyda font-bold shrink-0">{convertToPersianNumber(index + 1)}</span>
							{item.title}
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
