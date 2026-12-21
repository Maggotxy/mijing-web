'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';

type Status = 'idle' | 'sending' | 'done' | 'error';

// 与收集端 demo-collector.js 的允许值逐字一致，改选项要同时改两处。
const SCALES = ['1–10人', '11–50人', '51–200人', '201–500人', '500人以上'];
const INDUSTRIES = [
  '贸易、批发零售',
  '制造',
  '服务（咨询、设计、IT、广告等）',
  '建筑、工程',
  '餐饮、住宿',
  '其他',
];
const FOCUS = [
  '合同审查与修订',
  '合同起草',
  '用工风险预检',
  '企业规则管理',
  '履约与回款提醒',
  '法条与案例检索',
];
const SLOTS = ['工作日上午', '工作日下午', '工作日晚上', '都可以，你们安排'];

export default function DemoForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);

    // 蜜罐：真人看不到这个字段，填了就是机器人。
    if (typeof data.get('hp') === 'string' && String(data.get('hp')).trim() !== '') {
      setStatus('done');
      return;
    }

    setStatus('sending');
    setError('');

    const qs = new URLSearchParams(window.location.search);
    const payload = {
      name: String(data.get('name') || '').trim(),
      company: String(data.get('company') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      scale: String(data.get('scale') || '').trim(),
      industry: String(data.get('industry') || '').trim(),
      focus: data.getAll('focus').filter((v): v is string => typeof v === 'string'),
      slot: String(data.get('slot') || '').trim(),
      note: String(data.get('note') || '').trim(),
      consent: data.get('consent') === 'on',
      source: {
        referrer: document.referrer.slice(0, 300),
        path: (window.location.pathname + window.location.search).slice(0, 300),
        utmSource: (qs.get('utm_source') || '').slice(0, 60),
        utmMedium: (qs.get('utm_medium') || '').slice(0, 60),
        utmCampaign: (qs.get('utm_campaign') || '').slice(0, 80),
      },
    };

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const message = body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
          ? body.error.trim() : '';
        throw new Error(message || `提交失败（${res.status}），请稍后重试`);
      }
      trackEvent('demo_submit', {
        scale: payload.scale,
        industry: payload.industry,
        focus: payload.focus.join(','),
      });
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : '提交失败，请检查网络后重试');
    }
  }

  if (status === 'done') {
    return (
      <div className="demo-done" role="status">
        <h2>收到了，我们尽快联系你</h2>
        <p>工作日 24 小时内会有人加你微信或直接致电，确认演示时间。</p>
        <p>
          着急的话，也可以直接打 <a href="tel:+8616600058831">166 0005 8831</a> 或加微信{' '}
          <strong>xmfw0707</strong>，备注「预约演示 + 公司名称」。
        </p>
      </div>
    );
  }

  return (
    <form className="demo-form" onSubmit={handleSubmit} noValidate={false}>
      <div className="demo-row">
        <div className="demo-field">
          <label htmlFor="demo-name">
            你的称呼<span className="demo-req">*</span>
          </label>
          <input id="demo-name" name="name" type="text" required maxLength={30} autoComplete="name" placeholder="例如：王经理" />
        </div>
        <div className="demo-field">
          <label htmlFor="demo-company">
            公司名称<span className="demo-req">*</span>
          </label>
          <input id="demo-company" name="company" type="text" required maxLength={60} autoComplete="organization" placeholder="营业执照上的全称或简称" />
        </div>
      </div>

      <div className="demo-row">
        <div className="demo-field">
          <label htmlFor="demo-phone">
            手机号<span className="demo-req">*</span>
          </label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            required
            inputMode="numeric"
            maxLength={20}
            autoComplete="tel"
            pattern="1[3-9][0-9]{9}"
            placeholder="11 位手机号，用于确认时间"
          />
        </div>
        <div className="demo-field">
          <label htmlFor="demo-email">邮箱（选填）</label>
          <input id="demo-email" name="email" type="email" maxLength={120} autoComplete="email" placeholder="方便接收演示材料" />
        </div>
      </div>

      <fieldset className="demo-question">
        <legend>
          公司规模<span className="demo-req">*</span>
        </legend>
        <div className="demo-options">
          {SCALES.map((opt) => (
            <label key={opt} className="demo-option">
              <input type="radio" name="scale" value={opt} required />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="demo-question">
        <legend>
          所属行业<span className="demo-req">*</span>
        </legend>
        <div className="demo-options">
          {INDUSTRIES.map((opt) => (
            <label key={opt} className="demo-option">
              <input type="radio" name="industry" value={opt} required />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="demo-question">
        <legend>想重点看哪部分？（可多选）</legend>
        <div className="demo-options">
          {FOCUS.map((opt) => (
            <label key={opt} className="demo-option">
              <input type="checkbox" name="focus" value={opt} />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="demo-question">
        <legend>方便的时间（选填）</legend>
        <div className="demo-options">
          {SLOTS.map((opt) => (
            <label key={opt} className="demo-option">
              <input type="radio" name="slot" value={opt} />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="demo-field">
        <label htmlFor="demo-note">还有什么想先说的？（选填）</label>
        <textarea
          id="demo-note"
          name="note"
          rows={3}
          maxLength={500}
          placeholder="例如：主要想解决采购合同的付款条款，或者想先看看能不能对接我们现有的模板"
        />
      </div>

      <input className="demo-hp" type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <label className="demo-consent">
        <input type="checkbox" name="consent" required />
        <span>
          我同意小觅法务使用以上信息与我联系，用于安排本次演示。信息仅用于这一次沟通，不会用于其他用途，可随时要求删除（见
          <a href="/privacy">隐私政策</a>）。
        </span>
      </label>

      {status === 'error' && (
        <p className="demo-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="demo-submit" disabled={status === 'sending'}>
        {status === 'sending' ? '提交中…' : '提交，预约演示'}
      </button>
    </form>
  );
}
