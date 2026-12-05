import { docLandingPath } from "@/config/docLandings";
import { BlogPostDto } from "@/types/blogPost.type";
import { DocLanding } from "@/types/docLanding.type";
import { ArticleCardItem } from "../_components/articleCard/articleCard.type";

export function postToArticleCard(post: BlogPostDto): ArticleCardItem {
    return { href: `/posts/${post.slug}`, title: post.title, excerpt: post.excerpt, date: post.date, image: post.image };
}

export function docLandingToArticleCard(landing: DocLanding): ArticleCardItem {
    const heroPhoto = landing.heroPhoto?.ready ? landing.heroPhoto : null;
    return {
        href: docLandingPath(landing.slug),
        title: landing.h1,
        excerpt: landing.metaDescription,
        date: landing.updatedAt,
        image: heroPhoto?.path ?? null,
        imageAlt: heroPhoto?.alt,
    };
}
