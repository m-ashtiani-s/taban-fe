/** تا عکس واقعی هیرو آماده نشده، تصویرسازی سبک برگه‌ی ترجمه‌ی رسمی (تزئینی و بدون متن واقعی) جایش می‌آید */
export default function DocHeroIllustration() {
	return (
		<div aria-hidden className="max-lg:hidden relative h-[340px]">
			<div className="absolute inset-y-8 left-14 right-2 rotate-[-5deg] rounded-3xl bg-white/[0.06] border border-white/10" />
			<div className="absolute inset-y-0 left-6 right-10 rounded-3xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] p-7 flex flex-col">
				<div className="flex items-center justify-between">
					<div className="flex flex-col gap-1.5">
						<span className="h-2.5 w-24 rounded-full bg-primary/80" />
						<span className="h-2 w-16 rounded-full bg-neutral-2" />
					</div>
					<span className="peyda text-[11px] font-bold text-secondary border border-secondary/40 rounded-full px-3 py-1">ترجمه رسمی</span>
				</div>
				<div className="mt-7 flex flex-col gap-3">
					{["w-full", "w-11/12", "w-10/12", "w-full", "w-8/12", "w-9/12"].map((width, i) => (
						<span key={i} className={`h-2 rounded-full bg-neutral-1 ${width}`} />
					))}
				</div>
				<div className="mt-auto flex items-end justify-between">
					<div className="flex flex-col gap-1.5">
						<span className="h-2 w-20 rounded-full bg-neutral-2" />
						<span className="h-2 w-14 rounded-full bg-neutral-1" />
					</div>
					<div className="w-24 h-24 rounded-full border-2 border-dashed border-secondary/70 flex items-center justify-center rotate-[-14deg]">
						<div className="w-[76px] h-[76px] rounded-full border border-secondary/50 flex items-center justify-center text-center">
							<span className="peyda text-[10px] leading-4 font-bold text-secondary">
								مهر و امضای
								<br />
								مترجم رسمی
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
