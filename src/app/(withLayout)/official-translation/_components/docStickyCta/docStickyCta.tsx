import TabanButton from "@/app/_components/common/tabanButton/tabanButton";
import { DocStickyCtaProps } from "./docStickyCta.type";

/** در جریان صفحه است (sticky، نه fixed) تا محتوایی را نپوشاند و CLS نسازد */
export default function DocStickyCta({ label, href, trackSource, trackItem }: DocStickyCtaProps) {
	return (
		<div className="lg:hidden sticky bottom-[calc(env(safe-area-inset-bottom)+68px)] z-[90] px-4 pb-3">
			<TabanButton
				isLink
				href={href}
				data-track-event="start_order"
				data-track-source={trackSource}
				data-track-item={trackItem}
				className="!w-full !justify-center !bg-secondary !border-none !text-white font-semibold shadow-lg rounded-xl"
			>
				{label}
			</TabanButton>
		</div>
	);
}
