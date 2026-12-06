import TabanButton from "@/app/_components/common/tabanButton/tabanButton";
import { IconTranslate } from "@/app/_components/icon/icons";
import { DocOrderCtaProps } from "./docOrderCta.type";

export default function DocOrderCta({ title, description, href, trackSource, trackItem }: DocOrderCtaProps) {
	return (
		<div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-primary to-[#22405e] p-8 lg:p-10 mt-4">
			<img src="/images/footer/pattern2.svg" alt="" className="w-72 absolute left-0 bottom-0 opacity-20 pointer-events-none" />
			<div className="relative z-10 flex items-center justify-between gap-6 max-lg:flex-col max-lg:items-start">
				<div className="flex flex-col gap-2">
					<p className="peyda text-white text-2xl max-lg:text-xl font-extrabold">{title}</p>
					<p className="text-white/65 text-sm leading-7">{description}</p>
				</div>
				<TabanButton
					isLink
					href={href}
					data-track-event="start_order"
					data-track-source={trackSource}
					data-track-item={trackItem}
					icon={<IconTranslate strokeWidth={0} className="fill-white w-5 h-5" />}
					className="!bg-secondary !border-none !text-white !no-underline font-semibold rounded-xl shrink-0"
				>
					ثبت سفارش آنلاین
				</TabanButton>
			</div>
		</div>
	);
}
