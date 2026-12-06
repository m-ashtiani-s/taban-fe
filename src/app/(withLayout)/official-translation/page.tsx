import { Fragment } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOC_HUB, DOC_LANDINGS, DOC_LANDINGS_BASE_PATH, docLandingPath } from "@/config/docLandings";
import { BreadcrumbItem, ORGANIZATION_ID, absoluteUrl, buildBreadcrumbList, buildFaqPage, buildMetadata, softLaunchRobots } from "@/config/site";
import { getLiveDocLandings, isDocHubRenderable } from "@/server/docLandings";
import TabanButton from "@/app/_components/common/tabanButton/tabanButton";
import Breadcrumb from "@/app/_components/breadcrumb/breadcrumb";
import JsonLd from "@/app/_components/jsonLd/jsonLd";
import { IconArrow, IconTranslate } from "@/app/_components/icon/icons";
import { convertToJalaliDate } from "@/utils/dateConverts";
import { DocLandingSection } from "@/types/docLanding.type";
import LandingPhoto from "./_components/landingPhoto/landingPhoto";
import DocTrustBar from "./_components/docTrustBar/docTrustBar";
import DocHeroIllustration from "./_components/docHeroIllustration/docHeroIllustration";
import DocToc from "./_components/docToc/docToc";
import DocSectionCard from "./_components/docSectionCard/docSectionCard";
import DocFaqSection from "./_components/docFaqSection/docFaqSection";
import DocGuideList from "./_components/docGuideList/docGuideList";
import DocOrderCta from "./_components/docOrderCta/docOrderCta";
import DocAsideCta from "./_components/docAsideCta/docAsideCta";
import DocStickyCta from "./_components/docStickyCta/docStickyCta";
import { DOC_FAQ_SECTION_ID } from "./_constants/docPage";
import { groupSections } from "./_utils/groupSections";
import { renderRichText } from "./_utils/renderRichText";

export const revalidate = 3600;

const isPreview = DOC_HUB.status !== "published";
const ORDER_HREF = "/new-order";
const GUIDES_ID = "rahnama-madarek";

export function generateMetadata(): Metadata {
	if (!isDocHubRenderable()) return { title: "صفحه یافت نشد", robots: { index: false, follow: false } };
	return buildMetadata({
		title: DOC_HUB.seoTitle,
		absoluteTitle: true,
		description: DOC_HUB.metaDescription,
		path: DOC_LANDINGS_BASE_PATH,
		robots: isPreview ? { index: false, follow: false } : softLaunchRobots(DOC_LANDINGS_BASE_PATH),
	});
}

export default async function DocHubPage() {
	if (!isDocHubRenderable()) notFound();

	const landings = isPreview ? DOC_LANDINGS : await getLiveDocLandings();

	const path = DOC_LANDINGS_BASE_PATH;
	const breadcrumbItems: BreadcrumbItem[] = [
		{ name: "خانه", path: "/" },
		{ name: "ترجمه رسمی", path },
	];
	const groups = groupSections(DOC_HUB.sections);
	const hasGuides = landings.length > 0;
	const guidesGroup = groups.find((group) => group.heading.widget === "guides" || group.children.some((child) => child.widget === "guides"));
	const faqItems = DOC_HUB.faqs.filter((faq) => faq.answer.trim());
	const heroPhotoVisible = !!DOC_HUB.heroPhoto?.ready;
	const tocItems = [
		...groups.flatMap((group) => [
			{ id: group.id, title: group.heading.heading },
			...(hasGuides && group === guidesGroup ? [{ id: GUIDES_ID, title: "راهنمای ترجمه رسمی هر مدرک" }] : []),
		]),
		...(faqItems.length ? [{ id: DOC_FAQ_SECTION_ID, title: "پرسش‌های متداول" }] : []),
	];

	const serviceLd = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "ترجمه رسمی مدارک",
		serviceType: "ترجمه رسمی",
		description: DOC_HUB.metaDescription,
		url: absoluteUrl(path),
		provider: { "@id": ORGANIZATION_ID },
		areaServed: "IR",
	};

	const liveLandingPaths = new Set(landings.map((landing) => docLandingPath(landing.slug)));
	const isInternalLinkLive = (href: string) => isPreview || !href.startsWith(`${path}/`) || liveLandingPaths.has(href.split("#")[0]);

	const renderBody = (section: DocLandingSection) => renderRichText(section.body, isInternalLinkLive);

	return (
		<article className="bg-suppliment">
			<JsonLd data={serviceLd} />
			<JsonLd data={buildBreadcrumbList(breadcrumbItems)} />
			{faqItems.length > 0 && <JsonLd data={buildFaqPage(faqItems)} />}

			{isPreview && (
				<div className="bg-warning/20 text-neutral-800 text-sm text-center py-2 px-4">
					پیش‌نمایش پیش‌نویس — هاب ترجمه رسمی هنوز منتشر نشده و noindex است.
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
							راهنمای کامل ترجمه رسمی اسناد و مدارک
						</span>
						<h1 className="peyda text-white text-[42px] max-xl:text-[36px] max-lg:text-[28px] font-extrabold leading-[1.35]">{DOC_HUB.h1}</h1>
						<div className="text-white/70 leading-8 max-w-2xl [&_a]:text-secondary [&_a]:underline">{renderRichText(DOC_HUB.intro, isInternalLinkLive)}</div>
						<div className="flex items-center gap-3 flex-wrap pt-1">
							<TabanButton
								isLink
								href={ORDER_HREF}
								data-track-event="start_order"
								data-track-source={path}
								icon={<IconTranslate strokeWidth={0} className="fill-white w-5 h-5" />}
								className="!bg-secondary !border-none !text-white !no-underline font-semibold rounded-xl"
							>
								ثبت سفارش ترجمه رسمی
							</TabanButton>
							{hasGuides && (
								<a
									href={`#${GUIDES_ID}`}
									className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 duration-200"
								>
									راهنمای هر مدرک
									<IconArrow width={18} height={18} strokeWidth={0} className="fill-white rotate-180" />
								</a>
							)}
						</div>
						{DOC_HUB.updatedAt && (
							<span className="text-white/50 text-xs">
								آخرین بازبینی: <time dateTime={DOC_HUB.updatedAt}>{convertToJalaliDate(DOC_HUB.updatedAt)}</time>
							</span>
						)}
					</div>

					{heroPhotoVisible && DOC_HUB.heroPhoto ? (
						<div className="relative">
							<div className="absolute inset-0 translate-x-4 translate-y-4 rotate-[-3deg] rounded-3xl bg-white/[0.06] border border-white/10 max-lg:hidden" />
							<LandingPhoto
								photo={DOC_HUB.heroPhoto}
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
						<Fragment key={group.id}>
							<DocSectionCard group={group} renderBody={renderBody} />
							{hasGuides && group === guidesGroup && (
								<nav id={GUIDES_ID} aria-label="راهنمای مدارک" className="scroll-mt-28 flex flex-col gap-4 pt-2 pb-2">
									<h2 className="peyda text-primary font-extrabold text-[26px] max-lg:text-xl">راهنمای ترجمه رسمی هر مدرک</h2>
									<DocGuideList landings={landings} />
								</nav>
							)}
						</Fragment>
					))}

					{faqItems.length > 0 && <DocFaqSection title="پرسش‌های متداول ترجمه رسمی" items={faqItems} />}

					{/* ── دعوت پایانی ── */}
					<DocOrderCta
						title="ترجمه رسمی مدارکتان را همین حالا شروع کنید"
						description="مدرک و زبان را انتخاب کنید، هزینه را پیش از پرداخت ببینید و سفارش را آنلاین ثبت کنید."
						href={ORDER_HREF}
						trackSource={`${path}#cta`}
					/>
				</div>

				{/* ── ستون کناری (دسکتاپ) ── */}
				<aside className="max-lg:hidden sticky top-24 flex flex-col gap-4">
					{tocItems.length > 2 && <DocToc items={tocItems} variant="aside" />}
					<DocAsideCta href={ORDER_HREF} trackSource={`${path}#aside`} />
				</aside>
			</div>

			<DocStickyCta label="ثبت سفارش ترجمه رسمی" href={ORDER_HREF} trackSource={`${path}#sticky`} />
		</article>
	);
}
