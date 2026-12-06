import { Metadata } from "next";
import { ALLOW_INDEXING, SITE_URL } from "./global";
import { DOC_HUB, DOC_LANDINGS, DOC_LANDINGS_BASE_PATH, docLandingPath } from "./docLandings";
import { FaqItem } from "@/types/faq.type";

/**
 * ثابت‌های مرکزی هویت سایت برای استفاده در متادیتا، sitemap، robots و structured data.
 * منبع واحد تا عنوان/برند در همه‌جا یکدست بماند.
 */
export const SITE_NAME = "رسمی‌یاب";
// رسمی‌یاب در همه‌ی متن‌ها خودش دارالترجمه معرفی می‌شود، نه واسطه یا سامانه‌ای که کار را به دارالترجمه‌ی دیگری
// می‌سپارد. عنوان «دارالترجمه رسمی» همراه با شماره‌ی پروانه فقط با تایید صاحب کسب‌وکار اضافه می‌شود.
export const SITE_TITLE = "ترجمه رسمی آنلاین | دارالترجمه رسمی‌یاب";
export const SITE_DESCRIPTION =
	"ترجمه رسمی مدارک با مهر مترجم رسمی دادگستری؛ ثبت سفارش آنلاین، محاسبه‌ی لحظه‌ای هزینه، تاییدات دادگستری و امور خارجه و ارسال به سراسر کشور.";
export const SITE_LOCALE = "fa_IR";

const CANONICAL_SITE_URL = "https://rasmiyab.com";

/** آدرس پایه‌ی سایت (با fallback تا در نبود env هم build/runtime نشکند) */
export const SITE_BASE_URL = (SITE_URL || CANONICAL_SITE_URL).replace(/\/$/, "");

/**
 * لانچ تدریجی: تا وقتی ALLOW_INDEXING کل سایت را باز نکرده، فقط این مسیرها روی دامنه‌ی اصلی ایندکس می‌شوند و
 * بقیه‌ی صفحات noindex می‌مانند. شرط دامنه برای این است که استیجینگ و محیط محلی (SITE_URL دیگر) هرگز ایندکس نشوند.
 * صفحه‌ای که آماده‌ی ایندکس شد به این فهرست اضافه می‌شود؛ هاب و صفحات مدرکِ published خودکار در آن‌اند و /blog
 * هم چون فهرست همین صفحات است، با آن‌ها باز می‌شود. با ALLOW_INDEXING=true این فهرست بی‌اثر است.
 */
const PUBLISHED_DOC_LANDING_PATHS = DOC_LANDINGS.filter((landing) => landing.status === "published").map((landing) => docLandingPath(landing.slug));
export const SOFT_LAUNCH_INDEXABLE_PATHS = [
	"/",
	...(PUBLISHED_DOC_LANDING_PATHS.length ? ["/blog"] : []),
	...(DOC_HUB.status === "published" ? [DOC_LANDINGS_BASE_PATH] : []),
	...PUBLISHED_DOC_LANDING_PATHS,
];
export const IS_SOFT_LAUNCH = !ALLOW_INDEXING && SITE_BASE_URL === CANONICAL_SITE_URL && SOFT_LAUNCH_INDEXABLE_PATHS.length > 0;

export const INDEXABLE_ROBOTS: Metadata["robots"] = {
	index: true,
	follow: true,
	googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

/** robots صفحه‌ای که در لانچ تدریجی باز شده؛ undefined یعنی همان robots لایوت ریشه */
export function softLaunchRobots(path: string): Metadata["robots"] | undefined {
	return IS_SOFT_LAUNCH && SOFT_LAUNCH_INDEXABLE_PATHS.includes(path) ? INDEXABLE_ROBOTS : undefined;
}

export const ORGANIZATION_ID = `${SITE_BASE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_BASE_URL}/#website`;

/** لوگوی مربعی PNG؛ گوگل لوگوی SVG را برای Organization نمی‌پذیرد */
export const SITE_LOGO = { path: "/images/logo-512.png", width: 512, height: 512 };

/**
 * اطلاعات تماس از یک نقطه خوانده می‌شود (صفحه‌ی تماس، فوتر و اسکیما)؛
 * نام، آدرس و تلفن باید حرف‌به‌حرف با Google Business Profile یکی باشند.
 */
export const SITE_CONTACT = {
	phone: { display: "021-26755421", e164: "+982126755421" },
	whatsapp: { display: "09032009914", e164: "+989032009914" },
	email: "info@rasmiyab.com",
	address: {
		full: "تهران، محله دروس، خیابان شهید یوسف کلاهدوز، پلاک ۱۲۶",
		street: "محله دروس، خیابان شهید یوسف کلاهدوز، پلاک ۱۲۶",
		locality: "تهران",
		region: "تهران",
		country: "IR",
	},
};

export const telHref = (e164: string) => `tel:${e164}`;
export const whatsappHref = (e164: string) => `https://wa.me/${e164.replace(/^\+/, "")}`;

export type OpeningHours = { label: string; days: string[]; opens: string; closes: string; display: string };

/** ساعات کاری حضوری/تلفنی؛ هم جدول صفحه‌ی تماس و هم openingHoursSpecification از همین ساخته می‌شوند */
export const OPENING_HOURS: OpeningHours[] = [
	{
		label: "شنبه تا چهارشنبه",
		days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"],
		opens: "09:00",
		closes: "17:00",
		display: "۹:۰۰ تا ۱۷:۰۰",
	},
	{ label: "پنجشنبه", days: ["Thursday"], opens: "09:00", closes: "13:00", display: "۹:۰۰ تا ۱۳:۰۰" },
];

export type SocialProfile = { network: "instagram" | "telegram" | "whatsapp" | "linkedin"; url: string; label: string };

/**
 * پروفایل‌های رسمی شبکه‌های اجتماعی. تا وقتی پیج واقعی نداریم خالی می‌ماند؛ آیکون‌های فوتر و
 * صفحه‌ی تماس و فیلد sameAs اسکیما همه از همین آرایه ساخته می‌شوند و با خالی بودنش مخفی‌اند.
 */
export const SOCIAL_PROFILES: SocialProfile[] = [];

/** آدرس مطلق با همان انکدینگی که Next برای canonical می‌سازد (مهم برای اسلاگ‌های فارسی) */
export function absoluteUrl(path: string): string {
	return new URL(path, `${SITE_BASE_URL}/`).toString();
}

export type PageMetadataInput = {
	title: string;
	/** وقتی تایتل خودش نام برند را دارد، template لایوت ریشه دوباره اضافه‌اش نکند */
	absoluteTitle?: boolean;
	description: string;
	path: string;
	ogType?: "website" | "article";
	images?: string[];
	robots?: Metadata["robots"];
	article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
};

/**
 * متادیتای استاندارد هر صفحه‌ی قابل ایندکس. در Next شیء openGraph صفحه کل شیء ریشه را جایگزین
 * می‌کند، پس siteName و locale و url همین‌جا برای همه‌ی صفحات تکرار می‌شوند.
 */
export function buildMetadata({ title, absoluteTitle, description, path, ogType = "website", images, robots, article }: PageMetadataInput): Metadata {
	const url = absoluteUrl(path);
	const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
	return {
		title: absoluteTitle ? { absolute: title } : title,
		description,
		alternates: { canonical: url },
		openGraph: {
			type: ogType,
			siteName: SITE_NAME,
			locale: SITE_LOCALE,
			url,
			title: fullTitle,
			description,
			...(images?.length ? { images } : {}),
			...(ogType === "article" && article ? article : {}),
		},
		twitter: {
			card: "summary_large_image",
			title: fullTitle,
			description,
			...(images?.length ? { images } : {}),
		},
		...(robots ? { robots } : {}),
	};
}

/** هویت برند در یک @graph؛ بقیه‌ی اسکیماها فقط با @id به این دو نود ارجاع می‌دهند */
export function buildSiteGraph() {
	const sameAs = SOCIAL_PROFILES.map((p) => p.url);
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": ORGANIZATION_ID,
				name: SITE_NAME,
				alternateName: ["رسمی یاب", "Rasmiyab"],
				url: absoluteUrl("/"),
				logo: {
					"@type": "ImageObject",
					url: absoluteUrl(SITE_LOGO.path),
					width: SITE_LOGO.width,
					height: SITE_LOGO.height,
				},
				email: SITE_CONTACT.email,
				telephone: SITE_CONTACT.phone.e164,
				address: buildPostalAddress(),
				contactPoint: {
					"@type": "ContactPoint",
					contactType: "customer service",
					telephone: SITE_CONTACT.phone.e164,
					email: SITE_CONTACT.email,
					areaServed: "IR",
					availableLanguage: ["fa"],
				},
				...(sameAs.length ? { sameAs } : {}),
			},
			{
				"@type": "WebSite",
				"@id": WEBSITE_ID,
				name: SITE_NAME,
				url: absoluteUrl("/"),
				inLanguage: "fa-IR",
				publisher: { "@id": ORGANIZATION_ID },
			},
		],
	};
}

export function buildPostalAddress() {
	return {
		"@type": "PostalAddress",
		streetAddress: SITE_CONTACT.address.street,
		addressLocality: SITE_CONTACT.address.locality,
		addressRegion: SITE_CONTACT.address.region,
		addressCountry: SITE_CONTACT.address.country,
	};
}

export type BreadcrumbItem = { name: string; path: string };

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: absoluteUrl(item.path),
		})),
	};
}

export function buildFaqPage(items: FaqItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: { "@type": "Answer", text: item.answer },
		})),
	};
}
