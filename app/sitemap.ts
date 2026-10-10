import type { MetadataRoute } from "next";
import englishStories from "./english-stories.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-09");
  const baseUrl = "https://bonan.blog";
  return [
    {
      url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1,
      images: [`${baseUrl}/media/linkedin-profile.jpg`],
      alternates: { languages: { en: `${baseUrl}/`, "zh-CN": `${baseUrl}/zh`, "x-default": `${baseUrl}/` } },
    },
    {
      url: `${baseUrl}/zh`, lastModified, changeFrequency: "weekly", priority: 0.95,
      images: [`${baseUrl}/media/linkedin-profile.jpg`],
      alternates: { languages: { en: `${baseUrl}/`, "zh-CN": `${baseUrl}/zh`, "x-default": `${baseUrl}/` } },
    },
    {
      url: `${baseUrl}/bonan-zhong`, lastModified, changeFrequency: "monthly", priority: 0.9,
      images: [`${baseUrl}/media/linkedin-profile.jpg`],
      alternates: { languages: { en: `${baseUrl}/bonan-zhong`, "zh-CN": `${baseUrl}/zh/bonan-zhong`, "x-default": `${baseUrl}/bonan-zhong` } },
    },
    {
      url: `${baseUrl}/zh/bonan-zhong`, lastModified, changeFrequency: "monthly", priority: 0.9,
      images: [`${baseUrl}/media/linkedin-profile.jpg`],
      alternates: { languages: { en: `${baseUrl}/bonan-zhong`, "zh-CN": `${baseUrl}/zh/bonan-zhong`, "x-default": `${baseUrl}/bonan-zhong` } },
    },
    {
      url: `${baseUrl}/operation-grassfire`, lastModified: new Date("2026-09-28"), changeFrequency: "monthly", priority: 0.75,
      images: [`${baseUrl}/media/operation-grassfire-poster.png`],
    },
    ...englishStories.flatMap((story) => ["en", "zh"].map((lang) => ({
      url: `${baseUrl}/collected-light/${story.id}/${lang}`,
      lastModified: new Date(story.date),
      changeFrequency: "monthly" as const,
      priority: 0.72,
      images: story.image ? [`${baseUrl}${story.image}`] : undefined,
      alternates: { languages: { en: `${baseUrl}/collected-light/${story.id}/en`, "zh-CN": `${baseUrl}/collected-light/${story.id}/zh`, "x-default": `${baseUrl}/collected-light/${story.id}/en` } },
    }))),
  ];
}
