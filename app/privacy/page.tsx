import SiteFooter from '@/components/site-footer';
import type { Metadata } from 'next';
import GuideHeader from '@/components/guide-header';

const title = '隐私政策｜信息收集、保存与你的权利 | 小觅法务';
const description =
  '小觅法务隐私政策：说明账号、合同、用工与预约信息的收集、使用、保存、共享方式，以及你查询、更正、删除和撤回同意的具体权利。运营主体为天津觅径科技有限公司。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/privacy' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/privacy',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: '小觅法务 · 企业法务 AI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.png'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://mjvia.com/privacy',
      url: 'https://mjvia.com/privacy',
      name: title,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': 'https://mjvia.com/#website' },
      publisher: { '@id': 'https://mjvia.com/#organization' },
      dateModified: '2026-12-16',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://mjvia.com/' },
        { '@type': 'ListItem', position: 2, name: '隐私政策', item: 'https://mjvia.com/privacy' },
      ],
    },
  ],
};

export default function Privacy() {
  return (
    <>
      <article className="guide" id="top">
      <GuideHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <p className="eyebrow">小觅法务 · 隐私政策</p>
      <h1>隐私政策</h1>
      <p className="lede">
        本政策说明小觅法务（以下称「我们」）在你使用本网站与产品时如何处理你的信息。小觅法务由天津觅径科技有限公司运营。
      </p>
      <p className="guide-meta">更新于 2026-12-16 · 自更新之日起生效</p>

      <h2>一、我们收集哪些信息</h2>
      <p>我们只收集提供服务所必需的信息，主要分为五类：</p>
      <ol>
        <li><strong>账号信息</strong>：注册与登录时提供的手机号或邮箱，以及你设置的密码（以不可逆方式存储）。</li>
        <li><strong>你主动提交的内容</strong>：上传的合同文本与附件、你在审查过程中填写的说明与确认信息、你录入的企业资料。这些内容用于完成你发起的审查、修订与知识管理。根据功能，必要的文本可能交由提供模型推理服务的供应商处理。请先确认材料可以上传，具体处理方式见<a href="https://app.mjvia.com/privacy">工作台数据安全与隐私说明</a>。</li>
        <li><strong>使用记录</strong>：登录时间、操作记录、审查与修订结果、处理状态，用于向你展示处理进度、支持复核与追溯。</li>
        <li><strong>设备与日志信息</strong>：IP 地址、浏览器类型与版本、访问时间与访问路径，用于安全防护、故障排查与统计访问情况。推广试用会使用随机浏览器标记及网络地址的受保护摘要限制重复领取，并按推广码统计到访、注册、使用和开通情况。</li>
        <li><strong>预约与咨询信息</strong>：你通过「预约演示」或咨询渠道主动填写的姓名、公司名称、手机号、公司规模、所属行业，以及选填的邮箱与需求描述。这些信息仅用于安排演示、回复你的咨询与必要的后续沟通，不用于群发营销，不提供给第三方，也不用于模型训练。你可以随时要求删除，我们在 3 个工作日内处理。</li>
      </ol>

      <h2>二、我们如何使用这些信息</h2>
      <ol>
        <li>提供、维护与改进产品功能，完成你发起的合同审查、修订与知识管理。</li>
        <li>验证身份、保障账号与数据安全，识别异常登录与滥用行为。</li>
        <li>响应你的咨询、售后请求与数据权利请求。</li>
        <li>在必要时向你发送与服务直接相关的通知，例如安全提醒、服务变更与条款更新。</li>
      </ol>
      <p>我们不会将你上传的合同内容用于与你的使用无关的用途，也不会将其用于向第三方提供广告投放服务。</p>

      <h2>三、存储与安全</h2>
      <p>
        你的信息存储于中华人民共和国境内的服务器。我们通过 HTTPS 加密传输、访问权限控制、操作留痕等措施保护你的信息。互联网环境不存在绝对安全，请妥善保管账号与密码；如发现账号异常，请立即通过本页下方的方式联系我们。
      </p>
      <p>
        我们仅在实现本政策所述目的所必需的期限内保留你的信息，超出期限后将删除或匿名化处理，法律法规另有规定的除外。你注销账号后，我们将删除或匿名化你的账号信息与相关内容，法律法规要求留存的除外。
      </p>

      <h2>四、共享与委托处理</h2>
      <p>
        我们不会出售你的信息。为提供服务，我们可能委托云托管、短信或邮件送达等服务商处理必要的信息，并在委托范围内要求其承担保密与安全义务。除下列情形外，我们不会向第三方提供你的信息：
      </p>
      <ol>
        <li>已获得你的明确同意；</li>
        <li>根据法律法规、司法或行政机关的强制性要求；</li>
        <li>为保护你、我们或其他用户的合法权益所必需，且符合法律规定的条件。</li>
      </ol>

      <h2>五、你的权利</h2>
      <p>你可以通过本页下方的方式，要求查阅、复制、更正、补充或删除你的信息，也可以撤回授权或注销账号。我们会在核实你的身份后处理，法律法规另有规定的除外。</p>

      <h2>六、Cookie 与统计</h2>
      <p>
        本网站使用必要的 Cookie 维持登录状态与基本功能。我们可能统计页面访问量以了解内容的使用情况，统计结果不用于识别你的个人身份。
      </p>

      <h2>七、未成年人</h2>
      <p>本产品面向企业与经营者提供，不面向未成年人。我们不会主动收集未成年人的个人信息。</p>

      <h2>八、政策更新</h2>
      <p>本政策可能随产品与法律要求调整。发生重大变更时，我们会在本页面更新并标注更新日期；继续使用产品即表示你接受更新后的政策。</p>

      <h2>九、联系我们</h2>
      <p>
        与个人信息相关的问题、请求与投诉，可拨打 <a href="tel:+8616600058831">166 0005 8831</a> 或 <a href="tel:+8618622134666">186 2213 4666</a>（工作日 9:00–18:00），或发送邮件至 <a href="mailto:support@mjvia.com">support@mjvia.com</a>，或查看<a href="/contact">联系我们</a>页面。运营主体：天津觅径科技有限公司。
      </p>

      <nav className="guide-nav" aria-label="相关页面">
        <a href="/terms">服务条款</a>
        <a href="/contact">联系我们</a>
        <a href="/about">关于小觅法务</a>
        <a href="/">返回首页</a>
      </nav>
    </article>
      <SiteFooter />
    </>
  );
}
