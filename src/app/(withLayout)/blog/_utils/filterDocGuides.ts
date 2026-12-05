import { DocLanding } from "@/types/docLanding.type";

function normalizeSearchText(value: string): string {
    return value.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
}

/** جست‌وجوی مجله روی راهنماهای مدرک هم اعمال می‌شود (نام، کلمه‌ی اصلی، عنوان و توضیح) */
export function filterDocGuides(landings: DocLanding[], term: string): DocLanding[] {
    const query = normalizeSearchText(term);
    if (!query) return landings;
    return landings.filter((landing) =>
        normalizeSearchText([landing.name, landing.keyword, landing.h1, landing.metaDescription].join(" ")).includes(query)
    );
}
