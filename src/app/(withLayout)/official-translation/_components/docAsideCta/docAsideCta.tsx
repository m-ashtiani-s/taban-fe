import TabanButton from "@/app/_components/common/tabanButton/tabanButton";
import { DocAsideCtaProps } from "./docAsideCta.type";

export default function DocAsideCta({ href, trackSource, trackItem }: DocAsideCtaProps) {
	return (
		<div className="relative overflow-hidden rounded-3xl bg-primary p-6 flex flex-col gap-4">
			<img src="/images/footer/pattern1.svg" alt="" className="w-48 absolute right-0 top-0 opacity-20 pointer-events-none" />
			<div className="relative z-10 flex flex-col gap-2">
				<span className="peyda text-white font-bold text-lg">هزینه را از قبل بدانید</span>
				<span className="text-white/65 text-sm leading-7">قیمت دقیق با تاییدات و نسخه‌ها، پیش از پرداخت در فرم سفارش نمایش داده می‌شود.</span>
			</div>
			<TabanButton
				isLink
				href={href}
				data-track-event="start_order"
				data-track-source={trackSource}
				data-track-item={trackItem}
				className="relative z-10 !w-full !justify-center !bg-secondary !border-none !text-white !no-underline font-semibold rounded-xl"
			>
				شروع سفارش
			</TabanButton>
		</div>
	);
}
