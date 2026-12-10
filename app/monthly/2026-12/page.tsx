import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

export const metadata: Metadata = {
  title: '小觅月报 2026-12 | 小觅法务',
  description: '小觅月报 2026 年 12 月：5 篇指南与 2 个主题页上线，指南共 10 篇；拼音域名 301 上线；Bing 解封并重推 18 个页面；Perplexity 首次引用 mjvia.com；调研仍为 0 份回答，收集至 12 月 31 日。',
  alternates: { canonical: '/monthly/2026-12' },
  openGraph: {
    title: '小觅月报 2026-12 | 小觅法务',
    description: '5 篇指南与 2 个主题页上线，指南共 10 篇；拼音域名 301 上线；Bing 解封重推；Perplexity 首次引用 mjvia.com。',
    type: 'website',
    url: '/monthly/2026-12',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title: '小觅月报 2026-12 | 小觅法务', description: '5 篇指南与 2 个主题页上线，指南共 10 篇；拼音域名 301 上线；Bing 解封重推；Perplexity 首次引用 mjvia.com。', images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: '小觅月报 2026-12',
      description: '小觅月报 2026 年 12 月：5 篇指南与 2 个主题页上线，指南共 10 篇；拼音域名 301 上线；Bing 解封并重推 18 个页面；Perplexity 首次引用 mjvia.com；调研仍为 0 份回答，收集至 12 月 31 日。',
      url: 'https://mjvia.com/monthly/2026-12',
      inLanguage: 'zh-CN',
      datePublished: '2026-12-01',
      dateModified: '2026-12-01',
      author: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
      publisher: { '@type': 'Organization', name: '小觅法务', url: 'https://mjvia.com/' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '小觅月报 2026-12', item: 'https://mjvia.com/monthly/2026-12' },
      ],
    },
  ],
};

export default function Monthly202612() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
      <p className="eyebrow">小觅法务 · 小觅月报</p>
      <h1>小觅月报 2026-12</h1>
      <p className="lede">小觅月报每月一期，汇总产品、内容与法规库的更新。2026-11 月报只记到 11 月 1 日，本期补记 11 月 2 日至 30 日的新进展：指南增至 10 篇，两个主题页上线，拼音域名完成 301，Bing 解封并重推，Perplexity 首次引用了 mjvia.com。</p>
      <p className="guide-meta">2026 年 12 月 · 小觅法务</p>

      <h2>5 篇指南上线，指南共 10 篇</h2>
      <p>11 月 2 日上线 2 篇：合同里的定金最多是多少？（定金上限为主合同标的额的百分之二十）、解除劳动合同，经济补偿怎么算？（按工作年限，每满一年支付一个月工资）。11 月 24 日上线 3 篇：劳动争议怎么申请仲裁？（先协商、调解，调解不成再申请仲裁，时效一年）、劳动合同到期不续签，补偿怎么算？（补偿要看是谁不续、条件变没变）、试用期最长是多久？工资最低是多少？（试用期按合同期限分三档，工资有两条底线）。指南共 10 篇，每篇答案前置、引用法条原文、配检查清单。</p>

      <h2>两个新页面：企业法务 Agent 与法务AI</h2>
      <p>11 月 24 日上线两个新页面：企业法务 Agent 主题页（/enterprise-legal-agent，面向中小企业日常法务的法务智能体）与法务AI 品类页（/legal-ai，法务AI 是什么、能做什么、怎么选）。两个页面分别覆盖「企业法务 Agent」「法务智能体」与「法务AI」等说法。</p>

      <h2>拼音域名 301 上线</h2>
      <p>11 月 27 日，拼音域名 xiaomifawu.com（裸域与 www）301 到 mjvia.com，路径保留；SEO 只做 mjvia.com 一个规范域，不再向搜索引擎提交拼音域名，外链只指 mjvia.com。中文用户直接输入拼音域名即可到达官网。</p>

      <h2>Bing 解封并重推</h2>
      <p>11 月 26 日，Bing 回信：工单 REQ00417253 的问题已解决，工单将关闭，恢复可能需 2–3 周，并建议用 IndexNow 加快重抓。11 月 27 日，18 个页面用 IndexNow 重推（全部返回 200），并在站长平台逐个提交收录请求，18 条全部显示提交成功。11 月 30 日站长平台显示首页已索引，全站已索引数为 1，其余 17 页尚未索引；公开搜索上仍查不到（截至 11 月 30 日晚），恢复仍在进行中。</p>

      <h2>Google 收录波动与 www 重复页</h2>
      <p>11 月 27 日，Google 上 site:mjvia.com 显示 20 条，11 月 24 日上线的 5 个新页（劳动仲裁、合同到期不续签、试用期、企业法务 Agent、法务AI）全部已收录。11 月 30 日复查：site: 返回 0 条，品牌词前 10 也无 mjvia.com，原因未证实（可能是搜索侧波动）。同日 Google Search Console 邮件提示两个新原因导致页面无法编入索引：未找到（404）与“重复网页，用户未选定规范网页”——www.mjvia.com 的 301 已回退为 200，与裸域内容重复，正在处理。11 月 29 日 18:08–18:10，官网曾短暂故障：首页与指南页返回边缘空白 404，源站正常，约 18:11 自行恢复。百度备案号申诉提交后仍无反馈，sitemap 提交仍待配额恢复。</p>

      <h2>月度检查：Perplexity 首次引用 mjvia.com</h2>
      <p>12 月 1 日第二次正式月查（单次抽样）：Perplexity 在回答“小觅法务能帮中小企业做什么？”时首次引用 mjvia.com，一次引用 7 页：首页、《合同里的定金最多是多少？》《企业法务 Agent》《合同审查重点看哪些条款》《法务AI》《中小企业合同管理现状调研 2026》《中小企业没有法务，怎么审合同》；定性正确（法务公司、非律所），价格 4,999 元/年引用准确。ChatGPT 22 条回答中 0 提及、0 引用；豆包、DeepSeek、Kimi、Qwen 四家本月因登录问题未能系统抽查，通义本月 0 条回答。以上均为单次抽样，待下月复测确认。</p>

      <h2>价格调整：4,999 → 4,980 元/年</h2>
      <p>12 月 6 日，企业法务年费由人民币 4,999 元/年调整为 4,980 元/年，合同审查、用工预检、企业知识三项能力与服务范围不变。同日起官网联系方式增加第二个电话 186 2213 4666 与官方微信 xmfw0707。11 月 2 日，首页价格 FAQ 增加第 7 条“小觅法务怎么收费？”。</p>

      <h2>其他更新</h2>
      <p>11 月 2 日，页眉与 favicon 换用官方 logo 的门标几何，OG 图更新。11 月 11 日，页脚增加月报与调研入口，全站启用 HSTS。11 月 24 日，GitHub 官网仓库新增 README 并链回 mjvia.com。</p>

      <h2>调研仍为 0 份回答</h2>
      <p>中小企业合同管理现状调研截至 12 月 1 日仍是 0 份回答。调研 2026-10-31 至 12-31 收集回答，目标 100–300 家，完全匿名；结果汇总将于收集结束（12 月 31 日）后在本期补充公布，并用于更新指南页。</p>

      <h2>下月预告</h2>
      <p>1 月将汇总调研结果（样本量、各题占比、1–2 个核心数字），继续按真实提问增加指南页（第 11 篇草稿已备好：合同里的违约金怎么写才有效），并跟进 Bing 收录恢复、Google 收录与 AI 助手的引用情况。</p>

      <nav className="guide-nav" aria-label="相关链接">
        <a href="/monthly/2026-11">上一期：小觅月报 2026-11</a>
        <a href="/survey/contract-management-2026">参与调研：中小企业合同管理现状调研 2026</a>
        <a href="/guide">全部指南</a>
        <a href="/">返回首页</a>
      </nav>
      <div className="guide-cta">
        <p>进入工作台，从一份合同开始，了解与你业务相关的使用方式。</p>
        <a className="pill light" href="https://app.mjvia.com">进入工作台<span>→</span></a>
      </div>
    </article>
      <SiteFooter />
    </>
  );
}
