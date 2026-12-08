import React, { useState } from 'react';
import { getTranslation } from '../lib/translations';
import {
  BriefcaseBusiness, Building2, UserRound, ClipboardList, CalendarCheck,
  Wallet, Users, ShieldCheck, HelpCircle, Headphones, Info, ArrowRight,
  ChevronDown, Search, FileText
} from 'lucide-react';

type PublicSection = 'explore' | 'faqs' | 'support' | 'about';

interface PublicInfoTabProps {
  section: PublicSection;
  currentLang?: string;
  onNavigate: (section: 'home' | 'explore' | 'faqs' | 'support' | 'about') => void;
  onLogin: () => void;
}

const FAQ_KEYS = [
  ['publicFaqWho', 'publicFaqWhoAnswer'],
  ['publicFaqWorker', 'publicFaqWorkerAnswer'],
  ['publicFaqEmployer', 'publicFaqEmployerAnswer'],
  ['publicFaqTrust', 'publicFaqTrustAnswer'],
  ['publicFaqApply', 'publicFaqApplyAnswer'],
  ['publicFaqSafety', 'publicFaqSafetyAnswer'],
  ['publicFaqRecords', 'publicFaqRecordsAnswer'],
] as const;

export function PublicInfoTab({ section, currentLang = 'English', onNavigate, onLogin }: PublicInfoTabProps) {
  const t = (key: string) => getTranslation(currentLang, key);
  const [audience, setAudience] = useState<'worker' | 'employer'>('worker');

  const featureCards = audience === 'worker'
    ? [
        { icon: BriefcaseBusiness, title: t('publicFeatureJobs'), body: t('publicGuideJobsDescription') },
        { icon: UserRound, title: t('publicFeatureProfiles'), body: t('publicGuideWorkerDescription') },
        { icon: CalendarCheck, title: t('publicFeatureAttendance'), body: t('publicGuideAttendanceDescription') },
        { icon: Wallet, title: t('publicFeatureWages'), body: t('publicGuideWagesDescription') },
      ]
    : [
        { icon: ClipboardList, title: t('publicFeatureJobPosting'), body: t('publicGuideEmployerDescription') },
        { icon: Users, title: t('publicFeatureProfiles'), body: t('publicGuideProfilesDescription') },
        { icon: ClipboardList, title: t('publicFeatureWorkforce'), body: t('publicGuideWorkforceDescription') },
        { icon: CalendarCheck, title: t('publicFeatureAttendance'), body: t('publicGuideAttendanceDescription') },
        { icon: Wallet, title: t('publicFeatureWages'), body: t('publicGuideWagesDescription') },
      ];

  if (section === 'explore') {
    const guideDescription = audience === 'worker' ? 'publicGuideWorkerDescription' : 'publicGuideEmployerDescription';
    const guideSteps = audience === 'worker' ? 'publicGuideWorkerSteps' : 'publicGuideEmployerSteps';
    return (
      <div className="space-y-8">
        <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-brand-50/60 to-amber-50/70 p-6 sm:p-9">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">{t('publicExplore')}</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{t('publicFeaturesTitle')}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{t('publicFeaturesBody')}</p>
          <div className="mt-6 inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Choose your role">
            <button type="button" role="tab" aria-selected={audience === 'worker'} onClick={() => setAudience('worker')} className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${audience === 'worker' ? 'bg-[#102a43] text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <UserRound className="mr-2 inline h-4 w-4" />{t('publicWorkerTitle')}
            </button>
            <button type="button" role="tab" aria-selected={audience === 'employer'} onClick={() => setAudience('employer')} className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${audience === 'employer' ? 'bg-[#102a43] text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              <Building2 className="mr-2 inline h-4 w-4" />{t('publicEmployerTitle')}
            </button>
          </div>
        </header>

        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{t('publicWhatYouCanDo')}</h2>
            <p className="mt-1 text-sm text-slate-500">{t(guideDescription)}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featureCards.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-5 w-5" /></div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#102a43] p-6 text-white sm:p-8">
          <div className="flex items-center gap-2 text-amber-300"><FileText className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wider">{t('publicSeeHowWorks')}</span></div>
          <h2 className="mt-2 text-2xl font-extrabold">{t('publicHowTitle')}</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-200">{t(guideSteps)}</p>
          <button type="button" onClick={onLogin} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#f28c28] px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400">
            {t('publicNavAccess')} <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>
    );
  }

  if (section === 'faqs') {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><HelpCircle className="h-6 w-6" /></div>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{t('publicFaqTitle')}</h1>
          <p className="mt-2 text-sm text-slate-600">{t('publicAboutBody')}</p>
        </header>
        <div className="space-y-3">
          {FAQ_KEYS.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                <span>{t(question)}</span><ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">{t(answer)}</p>
            </details>
          ))}
        </div>
        <div className="rounded-2xl bg-emerald-50 p-5">
          <p className="text-sm font-semibold text-emerald-950">{t('publicContactTitle')}</p>
          <p className="mt-1 text-sm text-emerald-900">{t('publicContactBody')}</p>
          <button type="button" onClick={() => onNavigate('support')} className="mt-3 text-sm font-bold text-emerald-800 underline underline-offset-4">{t('publicContactTitle')} <ArrowRight className="ml-1 inline h-4 w-4" /></button>
        </div>
      </div>
    );
  }

  if (section === 'support') {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-emerald-50 p-6 sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800"><Headphones className="h-6 w-6" /></div>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{t('publicContactTitle')}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t('publicContactBody')}</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <Search className="h-6 w-6 text-brand-700" />
            <h2 className="mt-3 font-bold text-slate-900">{t('publicFaqTitle')}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t('publicFaqWorkerAnswer')}</p>
            <button type="button" onClick={() => onNavigate('faqs')} className="mt-4 text-sm font-bold text-brand-700 underline underline-offset-4">{t('publicLearnMore')}</button>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="h-6 w-6 text-emerald-700" />
            <h2 className="mt-3 font-bold text-slate-900">{t('publicFraudTitle')}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t('publicFraudBody')}</p>
          </article>
        </div>
        <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">{t('publicEmergencyNote')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-brand-50/50 to-emerald-50 p-6 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-800"><Info className="h-6 w-6" /></div>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{t('publicAboutTitle')}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{t('publicAboutBody')}</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-slate-900">{t('publicProblemTitle')}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t('publicProblemBody')}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-slate-900">{t('publicTrustSummary')}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t('publicDisclaimer')}</p>
        </article>
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => onNavigate('explore')} className="rounded-xl bg-[#102a43] px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">{t('publicExplore')}</button>
        <button type="button" onClick={onLogin} className="rounded-xl bg-[#f28c28] px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400">{t('publicNavAccess')}</button>
      </div>
    </div>
  );
}

export default PublicInfoTab;
