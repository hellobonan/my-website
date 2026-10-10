import type { Metadata } from "next";

const siteUrl = "https://bonan.blog";

export const metadata: Metadata = {
  title: "钟博南（Bonan Zhong）｜电商、市场平台与卖家服务领导者",
  description: "钟博南（Bonan Zhong）的中文官方网站，介绍其在酷澎、亚马逊、电商平台、卖家服务、人工智能与生命科学领域的经历与文章。",
  keywords: ["钟博南", "Bonan Zhong", "酷澎", "亚马逊", "电商", "电子商务", "市场平台", "卖家服务", "人工智能", "生命科学"],
  alternates: {
    canonical: `${siteUrl}/zh`,
    languages: { en: `${siteUrl}/`, "zh-CN": `${siteUrl}/zh`, "x-default": `${siteUrl}/` },
  },
  openGraph: {
    title: "钟博南（Bonan Zhong）｜中文官方网站",
    description: "市场平台、电商、卖家服务、人工智能、领导力与生命科学。",
    url: `${siteUrl}/zh`, type: "website", locale: "zh_CN", alternateLocale: ["en_US"],
    images: [{ url: `${siteUrl}/og.png`, width: 1733, height: 906, alt: "钟博南 Bonan Zhong" }],
  },
};

export default function ChineseHome() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/zh#webpage`,
    url: `${siteUrl}/zh`,
    name: "钟博南（Bonan Zhong）中文官方网站",
    description: "钟博南的中文官方网站，涵盖电商平台、卖家服务、人工智能、领导力与生命科学。",
    inLanguage: "zh-CN",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#bonan-zhong` },
  };

  return (
    <main className="profile-page" lang="zh-CN">
      <header className="profile-header"><a href="/">Hello Bonan</a><a href="/">English · 英文</a></header>
      <article className="profile-article">
        <section className="profile-hero">
          <div>
            <p className="eyebrow">市场平台 · 电子商务 · 卖家服务 · 系统思考</p>
            <h1>钟博南<span>Bonan Zhong</span></h1>
            <p>钟博南的中文官方网站，分享市场平台、电商、卖家服务、人工智能、领导力、文化与生命科学领域的经历和思考。</p>
          </div>
          <img className="profile-photo" src="/media/linkedin-profile.jpg" alt="钟博南（Bonan Zhong），市场平台与电子商务领导者" />
        </section>
        <section className="profile-details">
          <div className="profile-language">
            <h2>关于钟博南</h2>
            <p>钟博南（Bonan Zhong）是一位市场平台与电子商务领导者，职业经历横跨外科医学、再生医学、生物技术、亚马逊与酷澎。他把科学研究中的严谨方法与系统思维运用于平台增长、卖家服务、客户管理、消费者体验和组织领导。</p>
            <p>他的工作与生活连接西雅图、首尔和多伦多，并拥有多伦多大学背景。目前关注人工智能、市场平台愿景、卖家体验，以及能够持续学习和适应的组织。</p>
            <p><a href="/zh/bonan-zhong">阅读完整中文简介</a> · <a href="/#essays">阅读「采光集」文章</a></p>
          </div>
          <div className="profile-language">
            <h2>网站内容</h2>
            <p>这里收录钟博南关于领导力、电商平台、商业系统、文化、旅行和生命科学的原创文章，以及影像与生活观察。</p>
            <p>英文读者可访问 <a href="/">English homepage</a>；中文读者可通过主页语言切换浏览对应的中文内容。</p>
          </div>
        </section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  );
}
