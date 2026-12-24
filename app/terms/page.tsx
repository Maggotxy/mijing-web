import { annualLabel } from '@/lib/trial';
import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '服务条款｜使用规范、AI 输出说明与责任边界 | 小觅法务';
const description =
  '小觅法务服务条款：服务内容、账号与安全、使用规范、AI 输出说明、费用、知识产权、责任限制与争议解决。运营主体为天津觅径科技有限公司。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/terms' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/terms',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/terms',
      url: 'https://mjvia.com/terms',
      name: title,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      publisher: { '@id': 'https://mjvia.com/#organization' },
      dateModified: '2026-12-05',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '服务条款', item: 'https://mjvia.com/terms' },
      ],
    },
  ],
};

export default function Terms() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <p className="eyebrow">小觅法务 · 服务条款</p>
      <h1>服务条款</h1>
      <p className="lede">
        本条款是你与小觅法务运营方天津觅径科技有限公司之间就使用本网站与产品达成的约定。注册、登录或使用产品，即表示你已阅读并同意本条款。
      </p>
      <p className="guide-meta">更新于 2026-12-05 · 自更新之日起生效</p>

      <h2>一、服务内容</h2>
      <p>
        小觅法务是面向中小企业日常法务的 AI 工具，提供合同审查、条款修订、用工预检与企业知识管理等功能。具体功能以产品内实际提供的为准。
      </p>

      <h2>二、账号与安全</h2>
      <ol>
        <li>你应当以真实、准确的信息注册，并及时更新。</li>
        <li>账号仅供你所在企业授权的人员使用，你应妥善保管账号与密码，并对账号下的操作负责。</li>
        <li>发现账号被他人使用或存在安全风险时，应立即修改密码并通知我们。</li>
      </ol>

      <h2>三、使用规范</h2>
      <p>使用本服务时，你不得：</p>
      <ol>
        <li>上传含有违法内容、侵害他人合法权益或你无权处理的文件与信息；</li>
        <li>将服务用于欺诈、伪造、规避法律义务或其他违法目的；</li>
        <li>以爬取、逆向、批量注册等方式获取服务或数据，或干扰服务的正常运行；</li>
        <li>未经授权转售、转租或向第三方提供账号与服务。</li>
      </ol>

      <h2>四、关于 AI 输出的说明</h2>
      <p>
        小觅法务提供的是法务辅助工具，输出结果基于你提交的合同原文与确认的信息生成，属于参考意见，不构成法律意见，也不能替代执业律师的判断。你应当在采纳前自行核对事实、金额、期限与适用法律，并对最终签署与执行的文件负责。
      </p>
      <p>小觅法务不是律师事务所，不代理诉讼、仲裁或其他法律程序。</p>

      <h2>五、费用</h2>
      <p>
        小觅法务按年收费，标准价格为人民币 {annualLabel}，具体价格、服务范围与开票方式以购买页面或双方另行确认的内容为准。服务到期后，如未续费，我们将停止提供相应功能，并按<a href="/privacy">隐私政策</a>处理你的数据。
      </p>

      <h2>六、知识产权</h2>
      <p>
        本网站与产品的软件、界面、文字与标识归我们或相关权利人所有。你上传的合同与资料仍归你或原权利人所有；你授予我们为提供服务所必需的存储、处理与展示权限。你基于自己上传的内容形成的审查与修订结果，可自行使用。
      </p>

      <h2>七、服务的变更、中断与终止</h2>
      <p>
        我们可能因功能升级、维护或不可抗力调整、暂停部分服务，并尽可能提前通知。你违反本条款或法律法规时，我们有权限制或终止向你提供服务。
      </p>

      <h2>八、责任限制</h2>
      <p>
        我们将以合理谨慎维护服务的稳定与安全，但不对因网络故障、第三方服务中断、不可抗力或你自身操作导致的损失承担责任。在法律允许的范围内，我们对你承担的赔偿责任以你就该服务实际支付的费用为限。
      </p>

      <h2>九、法律适用与争议解决</h2>
      <p>本条款适用中华人民共和国法律。因本条款产生的争议，双方应先行协商；协商不成时，提交我们所在地有管辖权的人民法院处理。</p>

      <h2>十、联系我们</h2>
      <p>
        对本条款有疑问，可拨打 <a href="tel:+8616600058831">166 0005 8831</a> 或 <a href="tel:+8618622134666">186 2213 4666</a>（工作日 9:00–18:00），或发送邮件至 <a href="mailto:support@mjvia.com">support@mjvia.com</a>，或查看<a href="/contact">联系我们</a>页面。运营主体：天津觅径科技有限公司。
      </p>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/privacy">隐私政策</a>
        <a href="/contact">联系我们</a>
        <a href="/about">关于小觅法务</a>
        <a href="/">返回首页</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
