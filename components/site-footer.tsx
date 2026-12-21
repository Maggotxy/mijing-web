import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { signup } from '@/lib/trial';

const DEFAULT_NAV = (
  <>
    <a href="/product">产品</a>
    <a href="/pricing">价格</a>
    <a href="/guide">指南</a>
    <a href="/use-cases">适用场景</a>
    <a href="/booking">预约演示</a>
    <a href="/contact">联系</a>
  </>
);

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M4.26 2 L20.31 9.89 V30.02 L4.17 38 Z M35.74 11.22 L24.03 17.07 L23.95 30.02 L35.83 38 Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function SiteFooter({ nav }: { nav?: ReactNode }) {
  return (
    <footer className="footer section-pad">
      <div className="footer-top">
        <a href="/" className="brand" aria-label="小觅法务首页">
          <Mark />
          <span>小觅法务</span>
        </a>
        <nav aria-label="页脚导航">
          {nav ?? DEFAULT_NAV}
          <a href="/#cases">公开案例</a>
          <a href={signup}>免费试用</a>
          <a href="https://app.mjvia.com">进入工作台</a>
        </nav>
        <a href="#top" className="back-top">
          回到顶部 <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} 小觅法务</span>
        <p>小觅法务提供日常法务辅助。重大、复杂法律事务，请咨询专业律师。</p>
        <span>企业法务 AI</span>
      </div>
      <div className="footer-legal">
        <nav aria-label="网站与法律资料">
          <a href="/about">关于小觅法务</a>
          <a href="/product">产品介绍</a>
          <a href="/pricing">价格</a>
          <a href="/booking">预约演示</a>
          <a href="/contact">联系我们</a>
          <a href="/privacy">隐私政策</a>
          <a href="/terms">服务条款</a>
          <a href="/guide/sme-contract-review">中小企业合同审查指南</a>
          <a href="/use-cases">合同审查适用场景</a>
          <a href="/guide/contract-key-clauses">合同审查重点条款</a>
          <a href="/survey/contract-management-2026">合同管理调研</a>
          <a href="https://flk.npc.gov.cn/" target="_blank" rel="noopener noreferrer">国家法律法规数据库</a>
          <a href="https://www.court.gov.cn/" target="_blank" rel="noopener noreferrer">最高人民法院</a>
        </nav>
        <p>
          <span>电话 <a href="tel:+8616600058831">166 0005 8831</a> / <a href="tel:+8618622134666">186 2213 4666</a></span>
          <span>微信 xmfw0707</span>
          <span>邮箱 <a href="mailto:support@mjvia.com">support@mjvia.com</a></span>
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">津ICP备2026009754号-2</a>
          <span>天津觅径科技有限公司</span>
        </p>
      </div>
    </footer>
  );
}
