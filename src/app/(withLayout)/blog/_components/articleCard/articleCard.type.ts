/** هر چیزی که در مجله کارت می‌شود: مقاله‌ی وردپرس یا راهنمای ترجمه‌ی رسمی یک مدرک */
export type ArticleCardItem = {
    href: string;
    title: string;
    excerpt: string;
    date: string | null;
    image: string | null;
    imageAlt?: string;
};

export type ArticleCardProps = {
    article: ArticleCardItem;
};
