import type { Metadata, Viewport } from 'next';
import './globals.css';
const title = '小觅法务 · 企业法务 AI | 纷繁之中，自有明径';
// 构建日期（北京时间），用于 <meta name="dateUpdate">，供百度判断页面新鲜度
const buildDate = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
const description = '小觅法务是面向中小企业的企业法务 AI：结合合同原文与企业立场审查条款，确认后再修订，每一步有据可查。从一份合同开始，按年 4,980 元。';
export const metadata: Metadata = {
  metadataBase: new URL('https://mjvia.com'),
  title, description,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
  robots: { index: true, follow: true },
  openGraph: {
    title, description, type: 'website', locale: 'zh_CN', siteName: '小觅法务', url: '/',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
  icons: { icon: '/favicon.svg', apple: '/images/apple-touch-icon.png' },
  manifest: '/manifest.json',
  authors: [{ name: '天津觅经科技有限公司' }],
  keywords: ['企业法务 AI', '合同审查', '条款修改', '小觅法务'],
  other: { dateUpdate: buildDate },
  // 百度搜索资源平台站点验证（裸域 mjvia.com），删除会导致验证失效
  verification: { other: { 'baidu-site-verification': 'codeva-BkoEdtZPLG' } },
};
export const viewport: Viewport = { themeColor: '#ffffff' };
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://mjvia.com/#website', name: '小觅法务', url: 'https://mjvia.com/', description, inLanguage: 'zh-CN', publisher: { '@id': 'https://mjvia.com/#organization' } },
    { '@type': 'Organization', '@id': 'https://mjvia.com/#organization', name: '小觅法务', alternateName: 'MIJING', legalName: '天津觅经科技有限公司', url: 'https://mjvia.com/', logo: 'https://mjvia.com/images/og-image.png', brand: { '@type': 'Brand', name: '小觅法务', alternateName: 'MIJING' }, slogan: '纷繁之中，自有明径', knowsAbout: ['合同审查', '合同起草', '劳动合同', '用工合规', '企业法务', '企业知识管理'], address: { '@type': 'PostalAddress', addressRegion: '天津市', addressCountry: 'CN' }, sameAs: ['https://github.com/Maggotxy/mijing-web', 'https://github.com/Maggotxy/xiaomi-fawu-docs', 'https://maggotxy.github.io/xiaomi-fawu-docs/', 'https://github.com/Maggotxy/mijing-legal-ux-report', 'https://maggotxy.github.io/mijing-legal-ux-report/'], email: 'support@mjvia.com', contactPoint: { '@type': 'ContactPoint', telephone: ['+86-166-0005-8831', '+86-186-2213-4666'], email: 'support@mjvia.com', contactType: 'customer service', areaServed: 'CN', availableLanguage: ['zh-CN'] } },
    { '@type': 'VideoObject', name: '小觅法务品牌影像', description: '小觅法务品牌影像：江面落日航拍、中国 CBD 玻璃幕墙黄昏、亚洲商务人士签约落笔三幕实拍，1920×1080 与 1280×720 两档自适应。', thumbnailUrl: 'https://mjvia.com/images/hero-v4-4k-poster.webp', contentUrl: 'https://mjvia.com/images/hero-v5-1080.mp4', uploadDate: '2026-10-31T00:00:00+08:00', duration: 'PT16S' },
    { '@type': 'SoftwareApplication', name: '小觅法务', url: 'https://mjvia.com/', installUrl: 'https://app.mjvia.com/', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description, publisher: { '@id': 'https://mjvia.com/#organization' } },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
  </body></html>;
}
