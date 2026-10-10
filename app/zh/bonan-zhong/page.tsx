import type { Metadata } from "next";

const siteUrl = "https://bonan.blog";

export const metadata: Metadata = {
  title: "钟博南简介｜Bonan Zhong｜酷澎、亚马逊、电商与卖家服务",
  description: "钟博南（Bonan Zhong）的中文职业简介：酷澎总监、前亚马逊市场平台领导者，关注电商、卖家服务、客户管理、人工智能与生命科学。",
  alternates: {
    canonical: `${siteUrl}/zh/bonan-zhong`,
    languages: { en: `${siteUrl}/bonan-zhong`, "zh-CN": `${siteUrl}/zh/bonan-zhong`, "x-default": `${siteUrl}/bonan-zhong` },
  },
  openGraph: {
    title: "钟博南简介｜Bonan Zhong",
    description: "酷澎总监、前亚马逊市场平台领导者；电商、卖家服务、人工智能与生命科学。",
    url: `${siteUrl}/zh/bonan-zhong`, type: "profile", locale: "zh_CN", alternateLocale: ["en_US"],
    images: [{ url: `${siteUrl}/media/linkedin-profile.jpg`, width: 284, height: 350, alt: "钟博南 Bonan Zhong" }],
  },
};

export default function ChineseProfile() {
  const topics = ["市场平台", "电子商务", "卖家服务", "客户管理", "领导力", "亚马逊", "酷澎", "人工智能", "生命科学", "西雅图", "首尔", "多伦多"];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/zh/bonan-zhong#profile`,
    url: `${siteUrl}/zh/bonan-zhong`,
    name: "钟博南（Bonan Zhong）中文职业简介",
    inLanguage: "zh-CN",
    mainEntity: { "@id": `${siteUrl}/#bonan-zhong` },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };

  return (
    <main className="profile-page" lang="zh-CN">
      <header className="profile-header"><a href="/zh">钟博南</a><a href="/bonan-zhong">English · 英文</a></header>
      <article className="profile-article">
        <section className="profile-hero">
          <div>
            <p className="eyebrow">市场平台领导者 · 系统思考者 · 好奇的观察者</p>
            <h1>钟博南<span>Bonan Zhong</span></h1>
            <p>酷澎总监、前亚马逊市场平台领导者，工作领域包括电子商务、卖家服务、客户管理、消费者平台、组织领导与人工智能。</p>
          </div>
          <img className="profile-photo" src="/media/linkedin-profile.jpg" alt="钟博南（Bonan Zhong），市场平台与电子商务领导者" />
        </section>
        <section className="profile-details">
          <div className="profile-language">
            <h2>职业经历</h2>
            <p>钟博南（Bonan Zhong）是一位市场平台与电子商务领导者，职业经历横跨外科医学、再生医学、生物技术、亚马逊与酷澎。他将科学研究中的严谨方法和系统思维运用于电商平台增长、卖家服务、客户管理、消费者平台与组织领导。</p>
            <p>他的工作与生活连接西雅图、首尔和多伦多，并拥有多伦多大学背景。钟博南关注复杂组织中真正的瓶颈，以及如何构建能够持续适应和学习的系统。</p>
          </div>
          <div className="profile-language">
            <h2>关注领域与写作</h2>
            <p>目前关注领域包括人工智能、市场平台愿景、卖家体验和领导力发展。他的文章记录领导力、电商、市场平台、文化、旅行、生命科学，以及能够揭示系统如何运作的日常细节。</p>
            <p><a href="/zh">进入中文首页</a> · <a href="/#essays">阅读「采光集」</a></p>
          </div>
        </section>
        <div className="profile-topics" aria-label="经验领域">{topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
