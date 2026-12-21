'use client';

import { useState } from 'react';
import { ArrowUpRight, Download, ChevronDown } from 'lucide-react';
import { signup } from '@/lib/trial';
import css from './public-cases.module.css';

const examples = [
  {
    "name": "设备采购",
    "slug": "equipment",
    "title": "验收过了，为什么还收不到八成？",
    "role": "设备供货方",
    "source": "设备采购合同",
    "date": "2023-12-07",
    "file": "1218547384",
    "excerpt": "被告融资到位前，暂不向原告支付款项",
    "facts": "设备合同含税总价 885 万元。按付款进度，签约预付 30%，到货、安装、单机试车完成并验收合格后累计付至 80%。另有一条把付款同买方融资挂了钩。",
    "risk": "按进度算，累计应付到 708 万元。如果预付款 265.5 万元已付，这一步还差 442.5 万元。融资条款却给了买方推迟付款的理由。谈判时要把付款日期和融资进度分开。",
    "q": "如果先交货，再等融资呢？",
    "answer": "先把验收凭证和最迟付款日期写清。即便买方暂时拿不到融资，双方也有可以核对的付款节点。实际能否主张付款，还要结合完整合同和履行证据判断。",
    "before": "买方融资到位前，暂不向供方付款。",
    "after": "设备到货并完成安装及单机试车后，买方应在验收合格之日起十个工作日内，累计支付至合同总价的 80%。融资进度不影响各期付款期限。"
  },
  {
    "name": "节能服务",
    "slug": "energy",
    "title": "省下的钱说好七三分，谁来确认？",
    "role": "节能服务商",
    "source": "能源管理服务合同",
    "date": "2025-07-01",
    "file": "1224056348",
    "excerpt": "在每月的节能收益确认后",
    "facts": "七家门店的节能项目按月结算，服务商分享 70%，门店方分享 30%。分享期共八年、96 期。每月先确认收益，再结算上月应付款。",
    "risk": "假设一个月节省 10 万元，服务商可分得 7 万元。对账如果一直没人签，约好的分成就很难按时拿到。先谈清提交数据、提出异议和付款各要几天。",
    "q": "只有一部分对不上，能先拿到多少？",
    "answer": "假设双方只确认了 8 万元的节能收益，按 70% 算，服务商对应的无争议部分是 5.6 万元。可以约定先付这笔钱，剩余部分单独复核。",
    "before": "双方确认每月节能收益后，门店方在当月支付上月的收益分成。",
    "after": "服务商每月前五个工作日内提交上月节能数据。门店方收到后五个工作日内确认或书面列明异议，并于当月末前支付无争议节能收益的 70%。双方在收到异议后十个工作日内复核争议部分。"
  },
  {
    "name": "厂房租赁",
    "slug": "lease",
    "title": "第四年起涨一成，以后年年涨吗？",
    "role": "厂房承租方",
    "source": "房屋租赁合同",
    "date": "2025-09-01",
    "file": "1224632282",
    "excerpt": "从第四年（含第四年）起，每平方米月租金增加10%",
    "facts": "厂房租期七年，从 2025 年 9 月 15 日至 2032 年 9 月 14 日。起租时折算每平方米月租金 17.90 元，合同约定从第四年起增加 10%。",
    "risk": "按一次上调计算，第四年每平方米月租金为 19.69 元。仅凭这句话，不能认定第五年还要再涨。最好把调价次数和调价后适用的年份写清。",
    "q": "想接着租，什么时候要提？",
    "answer": "按披露的续租安排，承租方须提前三个月书面提出申请。建议在 2032 年 6 月 14 日前送达并保留记录。双方谈妥后还要另签协议，发出申请不会自动续租。",
    "before": "从第四个租赁年度起，每平方米月租金上调 10%。",
    "after": "自 2028 年 9 月 15 日起，在原每平方米月租金基础上一次性上调 10%。第四至第七个租赁年度适用同一标准，至本租期届满不再递增。"
  }
];

export default function PublicCases() {
  const [index, choose] = useState(0);
  const item = examples[index];
  return <section id="cases" className={css.section + ' section-pad'} aria-labelledby="case-title">
    <div className={css.heading}>
      <div>
        <span className="eyebrow">CONTRACT STORIES</span>
        <h2 id="case-title">看一份真实合同</h2>
      </div>
      <p>选一个场景，看看条款会怎样影响收款和履约。案例取自企业公开披露，问答与修订为演示，未使用客户文件。</p>
    </div>
    <div className={css.switcher} role="group" aria-label="选择合同场景">
      {examples.map((c,n)=><button key={c.slug} type="button" aria-pressed={n===index}
        onClick={()=>choose(n)} aria-controls="case-story"><span>0{n+1}</span>{c.name}</button>)}
    </div>
    <article id="case-story" className={css.story} key={item.slug}>
      <div>
        <span className={css.role}>{item.role}</span>
        <h3 aria-live="polite">{item.title}</h3>
        <p>{item.facts}</p>
        <blockquote>“{item.excerpt}”</blockquote>
        <a className={css.source} target="_blank" rel="noreferrer" href={'https://static.cninfo.com.cn/finalpage/'+item.date+'/'+item.file+'.PDF#page=2'}>
          {item.source}披露文件，第 2 页 <ArrowUpRight size={15}/>
        </a>
      </div>
      <div className={css.reading}>
        <h4>签之前，先算一笔账</h4>
        <p>{item.risk}</p>
        <details><summary>{item.q}<ChevronDown size={19}/></summary><p>{item.answer}</p></details>
        <details><summary>这条可以怎么改？<ChevronDown size={19}/></summary>
          <p><del>{item.before}</del></p><p><ins>{item.after}</ins></p>
          <small>原意概括与模拟改文。新增条件需双方协商。</small>
        </details>
        <div className={css.actions}>
          <a href={'/case-'+item.slug+'.docx'} download={item.name+'条款修订示例.docx'}><Download size={17}/>下载 Word 修订示例</a>
          <a href={signup}>用自己的合同试用 <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </article>
  </section>;
}
