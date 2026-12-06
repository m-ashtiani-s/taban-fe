import { FaqItem } from "./faq.type";

/**
 * draft: هنوز محتوایش کامل/تایید نشده؛ فقط وقتی سایت ایندکس‌پذیر نیست (استیجینگ/پیش از لانچ) برای
 * پیش‌نمایش تیم محتوا باز می‌شود و همیشه noindex است. published: صفحه‌ی واقعی؛ به وجود مدرک در سامانه
 * وابسته نیست و اگر مدرک (یا دسته‌اش) فعال باشد فقط ویجت قیمت و پیش‌انتخاب فلوی سفارش از آن استفاده می‌کنند.
 */
export type DocLandingStatus = "draft" | "published";

/** ویجتی که باید زیر متن همان بخش رندر شود؛ این‌طوری ترتیب بلوک‌ها را محتوا تعیین می‌کند نه قالب */
/** guides فقط در هاب: فهرست راهنمای صفحات مدرکِ منتشرشده، بلافاصله بعد از کارت همان بخش (بیرون از متن تا استایل فهرست متن رویش ننشیند) */
export type DocLandingWidget = "price" | "sample" | "guides";

export type DocLandingSection = {
	heading: string;
	level: 2 | 3;
	/** متن ساده با پاراگراف (خط خالی)، فهرست («- » یا «۱. »)، **پررنگ** و [لینک](/آدرس) */
	body: string;
	widget?: DocLandingWidget;
	photo?: DocLandingPhoto;
};

/** عکس صفحه. تا وقتی فایلش در public گذاشته نشده (ready: false)، هیچ‌جا نمایش داده نمی‌شود. */
export type DocLandingPhoto = {
	/** مسیر فایل نهایی زیر public، مثل /images/doc-landings/daneshnameh/hero.webp */
	path: string;
	ready: boolean;
	alt: string;
	/** توضیح قابل نمایش، از جمله مشخص کردن تصاویر نمایشی یا بازآرایی‌شده */
	caption?: string;
	width: number;
	height: number;
	aspectRatio: string;
};

export type DocLandingSampleImage = { src: string; alt: string; width: number; height: number };

export type DocLanding = {
	slug: string;
	/**
	 * کلید پایدار مدرک در سامانه (فیلد documentType پنل ادمین). عمداً به‌جای translationItemId
	 * نگه داشته می‌شود چون آی‌دی مونگو بین محیط‌ها فرق دارد. null یعنی مدرک هنوز در سامانه تعریف نشده.
	 */
	documentType: string | null;
	/**
	 * صفحه‌ی چندمدرکی (مثل «مدارک تحصیلی»): به‌جای یک documentType به همه‌ی مدارک فعالِ یک دسته‌ی پنل ادمین
	 * وصل می‌شود و کاربر مدرکش را در ویجت قیمت انتخاب می‌کند. مقدار = عنوان دسته در پنل (categoryName)،
	 * چون آی‌دی دسته بین محیط‌ها فرق دارد.
	 */
	categoryTitle?: string;
	publishMonth: number;
	status: DocLandingStatus;
	/** نام کوتاه مدرک برای بردکرامب و کارت‌ها */
	name: string;
	/** کلمه‌ی اصلی صفحه؛ انکرتکست همه‌ی لینک‌های داخلی به این صفحه */
	keyword: string;
	seoTitle: string;
	metaDescription: string;
	h1: string;
	intro: string;
	serviceType: string;
	sections: DocLandingSection[];
	faqs: FaqItem[];
	relatedSlugs: string[];
	sampleImage?: DocLandingSampleImage;
	heroPhoto?: DocLandingPhoto;
	/** تاریخ آخرین بازبینی محتوا (YYYY-MM-DD) برای sitemap و «تاریخ بازبینی» صفحه */
	updatedAt: string | null;
};

export type DocHub = {
	status: DocLandingStatus;
	seoTitle: string;
	metaDescription: string;
	h1: string;
	intro: string;
	sections: DocLandingSection[];
	faqs: FaqItem[];
	heroPhoto?: DocLandingPhoto;
	updatedAt: string | null;
};
