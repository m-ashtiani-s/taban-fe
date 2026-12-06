import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DOC_HUB, DOC_LANDINGS, DOC_LANDINGS_BASE_PATH, docLandingPath } from "@/config/docLandings";
import { BreadcrumbItem, ORGANIZATION_ID, absoluteUrl, buildBreadcrumbList, buildFaqPage, buildMetadata, softLaunchRobots } from "@/config/site";
import { getBuildableDocSlugs, getLiveDocLandings, isDocHubRenderable, resolveDocLanding } from "@/server/docLandings";
import TabanButton from "@/app/_components/common/tabanButton/tabanButton";
import Breadcrumb from "@/app/_components/breadcrumb/breadcrumb";
import JsonLd from "@/app/_components/jsonLd/jsonLd";
import { IconArrow, IconTranslate } from "@/app/_components/icon/icons";
import { convertToJalaliDate } from "@/utils/dateConverts";
import { DocLandingSection } from "@/types/docLanding.type";
import LivePrice from "../_components/livePrice/livePrice";
import LandingPhoto from "../_components/landingPhoto/landingPhoto";
import DocTrustBar from "../_components/docTrustBar/docTrustBar";
import DocHeroIllustration from "../_components/docHeroIllustration/docHeroIllustration";
import DocToc from "../_components/docToc/docToc";
import DocSectionCard from "../_components/docSectionCard/docSectionCard";
import DocFaqSection from "../_components/docFaqSection/docFaqSection";
import DocGuideList from "../_components/docGuideList/docGuideList";
import DocOrderCta from "../_components/docOrderCta/docOrderCta";
import DocAsideCta from "../_components/docAsideCta/docAsideCta";
import DocStickyCta from "../_components/docStickyCta/docStickyCta";
import { DOC_FAQ_SECTION_ID } from "../_constants/docPage";
import { groupSections } from "../_utils/groupSections";
import { renderRichText } from "../_utils/renderRichText";

type DocLandingPageProps = { params: { slug: string } };

// آدرس‌های فارسی قدیمی (/ترجمه-رسمی/<اسلاگ>) در next.config.mjs با ۳۰۱ به این روت می‌رسند. به‌جای
// dynamicParams=false، اسلاگ ناشناخته یا پیش‌نویسِ سایت ایندکس‌پذیر در resolveDocLanding به notFound می‌رسد.
// مدارک سامانه (برای ویجت قیمت) هر ساعت بازخوانی می‌شوند.
export const revalidate = 3600;

export function generateStaticParams() {
	return getBuildableDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DocLandingPageProps): Promise<Metadata> {
	const landing = await resolveDocLanding(params.slug);
	if (!landing) return { title: "صفحه یافت نشد", robots: { index: false, follow: false } };

	const path = docLandingPath(landing.slug);
	return buildMetadata({
		title: landing.seoTitle,
		absoluteTitle: true,
		description: landing.metaDescription,
		path,
		robots: landing.isPreview ? { index: false, follow: false } : softLaunchRobots(path),
	});
}

export default async function DocLandingPage({ params }: DocLandingPageProps) {
	const landing = await resolveDocLanding(params.slug);
	if (!landing) notFound();

	const liveLandings = await getLiveDocLandings();

	const path = docLandingPath(landing.slug);
	const hubIsLinkable = DOC_HUB.status === "published" || (landing.isPreview && isDocHubRenderable());
	const breadcrumbItems: BreadcrumbItem[] = [
		{ name: "خانه", path: "/" },
		...(hubIsLinkable ? [{ name: "ترجمه رسمی", path: DOC_LANDINGS_BASE_PATH }] : []),
		{ name: landing.name, path },
	];
	const relatedPool = landing.isPreview ? DOC_LANDINGS : liveLandings;
	const related = landing.relatedSlugs
		.map((slug) => relatedPool.find((item) => item.slug === slug))
		.filter((item): item is (typeof relatedPool)[number] => !!item);
	const answeredFaqs = landing.faqs.filter((faq) => faq.answer.trim());
	const faqItems = landing.isPreview ? landing.faqs.map((faq) => ({ ...faq, answer: faq.answer || "پاسخ در دست نگارش است." })) : answeredFaqs;
	// بخش نمونه‌ی ترجمه بدون تصویر واقعی در صفحه‌ی منتشرشده کلاً حذف می‌شود (تیتر بی‌محتوا نمی‌ماند)
	const visibleSections = landing.sections.filter(
		(section) => section.widget !== "sample" || !!landing.sampleImage || !!section.photo?.ready || landing.isPreview
	);
	const groups = groupSections(visibleSections);
	const priceGroup = groups.find((group) => group.heading.widget === "price" || group.children.some((child) => child.widget === "price"));
	const orderHref = landing.translationItemId ? `/new-order?item=${landing.translationItemId}` : "/new-order";
	const draftPlaceholder = <p className="text-neutral-400 italic">متن این بخش در دست نگارش است.</p>;
	const heroPhotoVisible = !!landing.heroPhoto?.ready;
	const tocItems = [...groups.map((group) => ({ id: group.id, title: group.heading.heading })), ...(faqItems.length ? [{ id: DOC_FAQ_SECTION_ID, title: "پرسش‌های متداول" }] : [])];

	const serviceLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: landing.keyword,
		serviceType: landing.serviceType,
		description: landing.metaDescription,
		url: absoluteUrl(path),
		provider: { "@id": ORGANIZATION_ID },
		areaServed: "IR",
	};

	const liveLandingPaths = new Set(liveLandings.map((item) => docLandingPath(item.slug)));
	// لینک درون‌متنی به صفحه‌ی مدرکی که هنوز منتشر نشده، در صفحه‌ی منتشرشده متن ساده می‌ماند تا به پیش‌نویس یا ۴۰۴ نرسد
	const isInternalLinkLive = (href: string) =>
		landing.isPreview || !href.startsWith(`${DOC_LANDINGS_BASE_PATH}/`) || liveLandingPaths.has(href.split("#")[0]);

	const livePrice = <LivePrice translationItemId={landing.translationItemId} items={landing.items} documentName={landing.name} sourcePage={path} />;

	const renderBody = (section: DocLandingSection) => (
		<>
			{section.body ? renderRichText(section.body, isInternalLinkLive) : landing.isPreview && draftPlaceholder}
			{section.widget === "price" && livePrice}
			{section.widget === "sample" &&
				!section.photo?.ready &&
				(landing.sampleImage ? (
					<figure className="my-6">
						<Image
							src={landing.sampleImage.src}
							alt={landing.sampleImage.alt}
							width={landing.sampleImage.width}
							height={landing.sampleImage.height}
							sizes="(max-width: 768px) 100vw, 720px"
							className="rounded-xl border border-neutral-100 w-full h-auto"
						/>
						<figcaption className="text-xs text-neutral-500 mt-2 text-center">{landing.sampleImage.alt}</figcaption>
					</figure>
				) : (
					<div className="my-4 rounded-xl border border-dashed border-neutral-300 bg-neutral-1 px-4 py-8 text-center text-sm text-neutral-400">
						تصویر نمونه‌ی ترجمه (با اطلاعات شخصی پوشیده) هنوز اضافه نشده است.
					</div>
				))}
		</>
	);

	return (
		<article className="bg-suppliment">
			<JsonLd data={serviceLd} />
			<JsonLd data={buildBreadcrumbList(breadcrumbItems)} />
			{answeredFaqs.length > 0 && <JsonLd data={buildFaqPage(answeredFaqs)} />}

			{landing.isPreview && (
				<div className="bg-warning/20 text-neutral-800 text-sm text-center py-2 px-4">
					پیش‌نمایش پیش‌نویس — این صفحه هنوز منتشر نشده، noindex است و در sitemap و لینک‌های سایت نمی‌آید.
				</div>
			)}

			{/* ── هیرو ── */}
			<section className="relative overflow-hidden bg-primary">
				<img src="/images/footer/pattern1.svg" alt="" className="w-[420px] absolute right-0 top-0 opacity-30 pointer-events-none" />
				<img src="/images/footer/pattern2.svg" alt="" className="w-[420px] absolute left-0 bottom-0 opacity-20 pointer-events-none max-lg:hidden" />
				<div className="absolute -left-40 -top-40 w-[520px] h-[520px] rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

				<div className="container max-lg:px-4 relative z-10 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 items-center pt-12 pb-28 lg:pt-16 lg:pb-32">
					<div className="flex flex-col gap-6">
						<Breadcrumb items={breadcrumbItems} />
						<span className="inline-flex items-center gap-2 text-secondary text-sm font-medium">
							<span className="h-px w-8 bg-secondary" />
							راهنمای کامل و ثبت سفارش آنلاین
						</span>
						<h1 className="peyda text-white text-[42px] max-xl:text-[36px] max-lg:text-[28px] font-extrabold leading-[1.35]">{landing.h1}</h1>
						<div className="text-white/70 leading-8 max-w-2xl [&_a]:text-secondary [&_a]:underline">
							{landing.intro ? renderRichText(landing.intro, isInternalLinkLive) : landing.isPreview && draftPlaceholder}
						</div>
						<div className="flex items-center gap-3 flex-wrap pt-1">
							<TabanButton
								isLink
								href={orderHref}
								data-track-event="start_order"
								data-track-source={path}
								data-track-item={landing.translationItemId ?? undefined}
								icon={<IconTranslate strokeWidth={0} className="fill-white w-5 h-5" />}
								className="!bg-secondary !border-none !text-white !no-underline font-semibold rounded-xl"
							>
								سفارش ترجمه رسمی {landing.name}
							</TabanButton>
							{priceGroup && (
								<a
									href={`#${priceGroup.id}`}
									className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 duration-200"
								>
									محاسبه‌ی هزینه
									<IconArrow width={18} height={18} strokeWidth={0} className="fill-white rotate-180" />
								</a>
							)}
						</div>
						{landing.updatedAt && (
							<span className="text-white/50 text-xs">
								آخرین بازبینی: <time dateTime={landing.updatedAt}>{convertToJalaliDate(landing.updatedAt)}</time>
							</span>
						)}
					</div>

					{heroPhotoVisible && landing.heroPhoto ? (
						<div className="relative">
							<div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[-3deg] rounded-3xl bg-white/[0.06] border border-white/10 max-lg:hidden" />
							<LandingPhoto
								photo={landing.heroPhoto}
								sizes="(max-width: 1024px) 100vw, 380px"
								className="relative rounded-3xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
							/>
						</div>
					) : (
						<DocHeroIllustration />
					)}
				</div>
			</section>

			{/* ── نوار ویژگی‌ها (روی لبه‌ی هیرو) ── */}
			<DocTrustBar />

			{/* ── محتوا + فهرست ── */}
			<div className="container max-lg:px-4 grid lg:grid-cols-[minmax(0,1fr)_290px] gap-8 items-start pt-10 pb-16 lg:pt-14 lg:pb-24">
				<div className="flex flex-col gap-6 min-w-0">
					{tocItems.length > 2 && <DocToc items={tocItems} variant="mobile" />}

					{groups.map((group) => (
						<DocSectionCard key={group.id} group={group} highlighted={group === priceGroup} renderBody={renderBody} />
					))}

					{faqItems.length > 0 && <DocFaqSection title={`پرسش‌های متداول ${landing.keyword}`} items={faqItems} />}

					{related.length > 0 && (
						<nav aria-label="مدارک مرتبط" className="flex flex-col gap-4 pt-4">
							<h2 className="peyda text-primary font-extrabold text-[26px] max-lg:text-xl">مدارک مرتبط</h2>
							<DocGuideList landings={related} />
						</nav>
					)}

					{/* ── دعوت پایانی ── */}
					<DocOrderCta
						title={`ترجمه رسمی ${landing.name} را همین حالا شروع کنید`}
						description="مدرک و زبان را انتخاب کنید، هزینه را پیش از پرداخت ببینید و سفارش را آنلاین ثبت کنید."
						href={orderHref}
						trackSource={`${path}#cta`}
						trackItem={landing.translationItemId ?? undefined}
					/>
				</div>

				{/* ── ستون کناری (دسکتاپ) ── */}
				<aside className="max-lg:hidden sticky top-24 flex flex-col gap-4">
					{tocItems.length > 2 && <DocToc items={tocItems} variant="aside" />}
					<DocAsideCta href={orderHref} trackSource={`${path}#aside`} trackItem={landing.translationItemId ?? undefined} />
				</aside>
			</div>

			<DocStickyCta
				label={`سفارش ترجمه رسمی ${landing.name}`}
				href={orderHref}
				trackSource={`${path}#sticky`}
				trackItem={landing.translationItemId ?? undefined}
			/>
		</article>
	);
}
