import Faq from "@/app/_components/faq/faq";
import { DOC_FAQ_SECTION_ID } from "../../_constants/docPage";
import { DocFaqSectionProps } from "./docFaqSection.type";

export default function DocFaqSection({ title, items }: DocFaqSectionProps) {
	return (
		<section id={DOC_FAQ_SECTION_ID} className="scroll-mt-28 flex flex-col gap-5 pt-4">
			<div className="flex flex-col gap-2">
				<span className="inline-flex items-center gap-2 text-secondary text-sm font-medium">
					<span className="h-px w-8 bg-secondary" />
					پاسخ کوتاه به سوال‌های رایج
				</span>
				<h2 className="peyda text-primary font-extrabold text-[26px] max-lg:text-xl">{title}</h2>
			</div>
			<div className="bg-white rounded-3xl">
				<Faq items={items} />
			</div>
		</section>
	);
}
