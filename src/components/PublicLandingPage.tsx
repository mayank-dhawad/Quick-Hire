import React, { useState } from 'react';
import { ArrowRight, Globe2, Users, Building2, ShieldCheck, CheckCircle2, BriefcaseBusiness, ClipboardCheck, Wallet, Search, UserRoundCheck, CalendarCheck, Bell, Languages, CircleCheck, Phone, Siren } from 'lucide-react';
import { VoiceAssistanceToggle } from './VoiceAssistanceToggle';
import { getTranslation } from '../lib/translations';

interface PublicLandingPageProps {
  currentLang: string;
  languages: string[];
  onLanguageChange: (language: string) => void;
  onLogin: () => void;
  onRegister: () => void;
}

export function PublicLandingPage({
  currentLang,
  languages,
  onLanguageChange,
  onLogin,
  onRegister,
}: PublicLandingPageProps) {
  const tr = (key: string, fallback: string) => getTranslation(currentLang, key) || fallback;
  const [journeyRole, setJourneyRole] = useState<'worker' | 'employer'>('worker');
  const [featureRole, setFeatureRole] = useState<'worker' | 'employer' | 'shared'>('worker');

  const sections = [
    { label: tr('publicNavAbout', 'About'), id: 'about' },
    { label: tr('publicNavHow', 'How It Works'), id: 'how-it-works' },
    { label: tr('publicNavFeatures', 'Features'), id: 'features' },
    { label: tr('publicNavFaq', 'FAQ'), id: 'faq' },
    { label: tr('publicNavSafety', 'Safety'), id: 'safety' },
    { label: tr('publicNavContact', 'Contact'), id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-[#fbfcf8] text-[#102a43] font-sans">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="h-1 bg-gradient-to-r from-[#ed8b23] via-white to-[#16834a]" aria-hidden="true" />
        <div className="border-b border-slate-200 bg-[#102a43] px-5 py-2 text-xs font-semibold text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <span className="tracking-wide">QuickHire | Independent rural employment platform</span>
            <span className="flex items-center gap-4 text-slate-100"><a href="#how-it-works" className="hover:text-[#f5b45f]">{tr('publicSeeHowWorks', 'How to use')}</a><a href="#safety" className="hover:text-[#f5b45f]">{tr('publicSafetyTitle', 'Safety information')}</a></span>
          </div>
        </div>
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="QuickHire home">
            <img src="/quickhire-logo.svg" alt="" className="h-14 w-14 rounded-2xl object-contain" />
            <span className="hidden sm:block">
              <span className="block text-[27px] font-extrabold leading-none tracking-tight">Quick<span className="text-[#f28c28]">Hire</span></span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-slate-500">{tr('appTagline', 'Rural work and workforce management, made simple.')}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="text-[15px] font-semibold text-slate-600 transition hover:text-[#102a43]">
                {section.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <label className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-slate-700">
              <Globe2 className="h-4 w-4" />
              <span className="hidden md:inline">{tr('language', 'Language')}</span>
              <select aria-label="Language" value={currentLang} onChange={(event) => onLanguageChange(event.target.value)} className="max-w-[105px] bg-transparent outline-none">
                {languages.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </label>
            <button onClick={onRegister} className="rounded-xl border border-[#102a43] bg-white px-4 py-3 text-sm font-bold text-[#102a43] transition hover:bg-slate-50 sm:px-5">{tr('authRegisterTab', 'Register')}</button>
            <button onClick={onLogin} className="rounded-xl bg-[#102a43] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a3d60] sm:px-5">{tr('authLoginTab', 'Login')}</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-gradient-to-r from-white via-[#fbfcf8] to-[#eaf5eb]">
          <div className="mx-auto grid min-h-[720px] max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:px-12 lg:py-20">
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2.5 text-xs font-extrabold tracking-[0.16em] text-[#147a43] shadow-sm sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                QUICKHIRE RURAL EMPLOYMENT PLATFORM
              </div>
              <h1 className="max-w-[780px] text-[clamp(3rem,5.2vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#102a43]">
                {tr('publicHeroTitle', 'Connecting rural talent with local opportunities')}
              </h1>
              <p className="mt-7 max-w-[760px] text-lg leading-relaxed text-slate-600 sm:text-xl">
                {tr('publicHeroBody', 'QuickHire brings workers and employers together to discover work, connect locally and manage assignments with clearer records.')}
              </p>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <button onClick={onRegister} className="inline-flex items-center gap-3 rounded-2xl bg-[#102a43] px-7 py-4 text-base font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-[#1a3d60]">
                  {tr('authRegisterTab', 'Register')} <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={onLogin} className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-base font-bold text-[#102a43] transition hover:bg-slate-50">{tr('authLoginTab', 'Login')}</button>
              </div>
              <p className="mt-8 flex items-center gap-2.5 text-sm font-medium text-slate-500">
                <CheckCircle2 className="h-5 w-5 text-green-700" />
                {tr('publicTrustSummary', 'A shared platform for job discovery, work coordination and clearer work and wage records.')}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[660px] rounded-[38px] bg-white p-4 shadow-[0_24px_70px_rgba(16,42,67,0.10)] sm:p-5">
              <div className="rounded-[28px] bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#f5a64b]">QUICKHIRE</p>
                    <h2 className="mt-3 max-w-[470px] text-2xl font-bold leading-[1.35] sm:text-[28px]">{tr('publicTrustSummary', '{tr('publicTrustSummary', 'A shared platform for job discovery, work coordination and clearer work and wage records.')}')}</h2>
                  </div>
                  <div className="mt-10 hidden rounded-2xl bg-white/10 p-4 text-[#f5b45f] sm:block"><Users className="h-7 w-7" /></div>
                </div>
                <div className="my-6 border-t border-white/15" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Users className="h-7 w-7 text-[#8bd0a6]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#8bd0a6]">{tr('publicWorkerTitle', 'FOR WORKERS')}</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{tr('publicWorkerShort', 'Find work and track work records')}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Building2 className="h-7 w-7 text-[#f5b45f]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#f5b45f]">{tr('publicEmployerTitle', 'FOR EMPLOYERS')}</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{tr('publicEmployerShort', 'Hire local talent and manage work')}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-sm leading-relaxed text-slate-200">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#8bd0a6]" />
                  <span>{tr('publicMobileAndLanguage', 'Designed for mobile access, with support for English, Hindi, Marathi, Bengali and Telugu.')}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 px-5 pb-1 pt-5 text-[11px] font-extrabold tracking-[0.2em] text-slate-500">
                <span>{tr('publicWorkerTitle', 'FOR WORKERS')}</span><span className="h-px flex-1 bg-slate-200" /><span>{tr('publicEmployerTitle', 'FOR EMPLOYERS')}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f5f8f5] to-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicAboutTitle', 'ABOUT QUICKHIRE')}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicAboutBody', 'Local work. Clearer connections.')}</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.</p>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Users className="h-7 w-7 text-green-700" /><h3 className="mt-3 font-bold">{tr('publicWorkerTitle', 'For workers')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideJobsDescription', 'Find nearby work, apply and keep a record of completed jobs.')}</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><Building2 className="h-7 w-7 text-[#c7781b]" /><h3 className="mt-3 font-bold">{tr('publicEmployerTitle', 'For employers')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideEmployerDescription', 'Post work, connect with local people and coordinate assignments.')}</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><ClipboardCheck className="h-7 w-7 text-[#102a43]" /><h3 className="mt-3 font-bold">{tr('publicFeatureWages', 'Clear records')}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr('publicGuideWagesDescription', 'Keep job, application and wage information together.')}</p></article>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="scroll-mt-28 bg-gradient-to-b from-white to-[#f7faf7] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicRoleWalkthrough', 'A SIMPLE JOURNEY')}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicHowTitle', 'How QuickHire works')}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{tr('publicGuideWorkerDescription', 'Choose how you use QuickHire and explore the steps. No complicated process—just a clear path from joining to getting work done.')}</p>
              <div className="mt-7 inline-flex rounded-2xl bg-slate-100 p-1.5" role="group" aria-label="Choose your QuickHire journey">
                <button type="button" onClick={() => setJourneyRole('worker')} aria-pressed={journeyRole === 'worker'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'worker' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>{tr('publicWorkerTitle', tr('publicWorkerTitle', 'I’m a worker'))}</button>
                <button type="button" onClick={() => setJourneyRole('employer')} aria-pressed={journeyRole === 'employer'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'employer' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>{tr('publicEmployerTitle', tr('publicEmployerTitle', 'I’m an employer'))}</button>
              </div>
            </div>
            <div className="mt-12 grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
              <div className="rounded-3xl bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#8bd0a6]">{journeyRole === 'worker' ? <Users className="h-6 w-6" /> : <Building2 className="h-6 w-6 text-[#f5b45f]" />}</div>
                <p className="mt-6 text-xs font-extrabold tracking-[0.18em] text-[#f5b45f]">{journeyRole === 'worker' ? 'FOR WORKERS' : 'FOR EMPLOYERS'}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{journeyRole === 'worker' ? tr('publicGuideWorkerDescription', 'Find work that fits your skills.') : tr('publicGuideEmployerDescription', 'Find people and manage work with clarity.')}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{journeyRole === 'worker' ? tr('publicGuideWorkerDescription', 'Build your profile, explore local opportunities and keep your work records together.') : tr('publicGuideEmployerDescription', 'Create job opportunities, connect with local workers and keep assignments and wage records organised.')}</p>
                <button type="button" onClick={onRegister} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#102a43] hover:bg-slate-100">Get started <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="space-y-3">
                {(journeyRole === 'worker' ? [
                  ['01', tr('publicGuideWorkerDescription', 'Create your worker profile'), tr('publicGuideWorkerSteps', 'Add your skills, experience and location so employers can understand the work you can do.'), Users],
                  ['02', tr('publicFeatureJobs', 'Explore local jobs'), tr('publicGuideJobsSteps', 'Browse opportunities and review the work, location, dates and wage details.'), Search],
                  ['03', tr('publicFaqApply', 'Apply and get selected'), tr('publicFaqApplyAnswer', 'Send an application and follow its status as the employer reviews it.'), ClipboardCheck],
                  ['04', tr('publicGuideWagesDescription', 'Complete work and track records'), tr('publicGuideWagesSteps', 'Follow your assignments and review completed work and recorded wages.'), Wallet],
                ] : [
                  ['01', tr('publicGuideEmployerDescription', 'Set up your employer profile'), tr('publicGuideEmployerSteps', 'Add your organisation or business details so workers know who is offering the job.'), Building2],
                  ['02', tr('publicFeatureJobPosting', 'Post a clear job'), tr('publicGuideEmployerSteps', 'Describe the work, location, dates, required skills and wage information.'), BriefcaseBusiness],
                  ['03', tr('publicGuideWorkforceDescription', 'Review and select workers'), tr('publicGuideWorkforceSteps', 'Review applications and choose workers for your assignment.'), UserRoundCheck],
                  ['04', tr('publicGuideAttendanceDescription', 'Coordinate and record work'), tr('publicGuideAttendanceSteps', 'Manage your workers and keep completion and wage records organised.'), CalendarCheck],
                ]).map(([number, title, description, Icon]) => {
                  const StepIcon = Icon as React.ComponentType<{ className?: string }>;
                  return (
                  <article key={number as string} className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fbfcf8] p-5 sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700" ><StepIcon className="h-5 w-5" /></div>
                    <div><p className="text-xs font-extrabold tracking-widest text-green-700">STEP {number as string}</p><h4 className="mt-1 text-lg font-bold">{title as string}</h4><p className="mt-1 leading-relaxed text-slate-600">{description as string}</p></div>
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f4f8f4] via-[#f8faf8] to-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">{tr('publicFeaturesTitle', 'MADE FOR EVERYDAY WORK')}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{tr('publicFeaturesTitle', 'Explore QuickHire features')}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{tr('publicFeaturesBody', 'Select a role to see the tools available. Each feature is designed to make work easier to find, organise and follow.')}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter features by role">
                {([{id:'worker',label:tr('publicWorkerTitle','For workers')},{id:'employer',label:tr('publicEmployerTitle','For employers')},{id:'shared',label:tr('publicFeaturesTitle','For everyone')}] as const).map(option => <button type="button" key={option.id} onClick={() => setFeatureRole(option.id)} aria-pressed={featureRole === option.id} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${featureRole === option.id ? 'border-[#102a43] bg-[#102a43] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#102a43]'}`}>{option.label}</button>)}
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(featureRole === 'worker' ? [
                [tr('publicFeatureJobs','Find nearby work'), tr('publicGuideJobsDescription','See jobs near your village or town and check the pay and work details.'), Search],
                [tr('publicFaqApply','Check your applications'), tr('publicFaqApplyAnswer','Know if an employer has seen or accepted your application.'), ClipboardCheck],
                [tr('wageWorkHistory','Past work'), tr('workCompletedLabel','See the jobs you have finished.'), BriefcaseBusiness],
                [tr('publicFeatureWages','Wages and payments'), tr('publicGuideWagesDescription','Check the wages and payments recorded for your work.'), Wallet],
                [tr('workerProfile','Worker profile'), tr('publicGuideProfilesDescription','Maintain your skills, experience, location and availability.'), Users],
              ] : featureRole === 'employer' ? [
                [tr('publicFeatureJobPosting','Post work'), tr('publicGuideEmployerDescription','Tell nearby workers what work you have and how much you will pay.'), BriefcaseBusiness],
                [tr('publicFeatureProfiles','Find local workers'), tr('publicGuideProfilesDescription','Explore worker profiles and the skills and availability they share.'), Search],
                [tr('publicGuideWorkforceDescription','Review applications'), tr('publicGuideWorkforceDescription','Check your applications and select workers for your jobs.'), UserRoundCheck],
                [tr('publicGuideWorkforceDescription','Manage your workers'), tr('publicGuideAttendanceDescription','Know who is working and what work is complete.'), CalendarCheck],
                [tr('publicFeatureWages','Wage records'), tr('publicGuideWagesDescription','Keep a record of wages agreed and payments made.'), Wallet],
              ] : [
                [tr('notifications','Notifications'), tr('publicFaqRecordsAnswer', 'Receive relevant updates about applications, assignments and account activity.'), Bell],
                [tr('publicMobileAndLanguage','Language support'), tr('publicMobileAndLanguage', 'Choose from the languages available on QuickHire.'), Languages],
                [tr('profileButton','Account and profile'), tr('profileButton', 'Manage your account details and the information associated with your role.'), Users],
                [tr('publicContactTitle','Help and support'), tr('publicContactBody', 'Find guidance and a way to get help when something is not clear.'), ShieldCheck],
              ]).map(([title, description, Icon]) => <article key={title as string} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700"><Icon className="h-5 w-5" /></div><h3 className="mt-4 text-lg font-bold">{title as string}</h3><p className="mt-2 leading-relaxed text-slate-600">{description as string}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-green-700">{tr('publicExplore', 'Available in your dashboard')} <CircleCheck className="h-4 w-4" /></div></article>)}
            </div>
            <div className="mt-9 rounded-2xl border border-green-200 bg-white p-5 text-center sm:p-6">
              <p className="font-semibold text-[#102a43]">{tr('publicExplore', 'Ready to get started?')}</p>
              <p className="mt-1 text-sm text-slate-600">{tr('publicTrustSummary', 'Join QuickHire to find work or hire workers.')}</p>
              <button type="button" onClick={onRegister} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-5 py-3 font-bold text-white hover:bg-[#1a3d60]">{tr('publicExplore', 'Join now')} <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </section>
        <section id="faq" className="scroll-mt-28 bg-gradient-to-b from-white to-[#f7faf7] py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-3xl font-extrabold">{tr('publicFaqTitle', 'Common questions')}</h2><div className="mt-8 grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">{tr('publicFaqWho', 'Who can use QuickHire?')}</h3><p className="mt-2 text-slate-600">{tr('publicFaqWhoAnswer', 'Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.')}</p></div><div><h3 className="font-bold">{tr('publicFaqWorker', 'How do I start?')}</h3><p className="mt-2 text-slate-600">{tr('publicAuthDialogIntro', 'Join now or log in. QuickHire opens the dashboard associated with your account role.')}</p></div></div></div></section>
        <section id="safety" className="scroll-mt-28 border-y border-slate-200 bg-gradient-to-b from-[#f5f8f5] to-[#fffaf2] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-green-800"><ShieldCheck className="h-4 w-4" /> Public safety information</div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#102a43] sm:text-3xl">{tr('publicSafetyTitle', 'Keep important help numbers close')}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{tr('publicSafetyIntro', 'For police, fire or ambulance emergency assistance in India, call 112.')}</p>
              </div>
              <a href="tel:112" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-[#147a43] px-7 py-5 text-xl font-extrabold text-white shadow-sm transition hover:bg-[#0f6336]"><Phone className="h-6 w-6" /> {tr('publicCallAction', 'Call')} 112</a>
            </div>
            <div className="mt-12">
              <div className="flex items-center gap-3"><ShieldCheck className="h-8 w-8 text-green-700" /><div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">{tr('publicSafetyTitle', 'SAFETY, SUPPORT & TRUST')}</p><h2 className="mt-1 text-3xl font-extrabold text-[#102a43]">{tr('publicHelplineDirectory', 'Public helplines')}</h2></div></div>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{tr('publicSafetyIntro', 'Quick access to public helplines. These services are operated by the relevant government agencies, not by QuickHire.')}</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['112', tr('sos112Title','National emergency'), tr('publicSafetyIntro','Police, fire and ambulance emergency response.'), 'tel:112'],
                  ['181', tr('publicWomen181','Women helpline'), tr('publicWomenSafetyBody','Support and information for women in distress.'), 'tel:181'],
                  ['1098', tr('publicChild1098','Child helpline'), tr('publicChild1098','Help for children in need of care and protection.'), 'tel:1098'],
                  ['1930', tr('publicCyber1930','Cyber crime helpline'), tr('publicCyber1930','Report cyber and online financial fraud.'), 'tel:1930'],
                  ['15100', tr('publicHelplineDirectory', 'Free legal aid'), tr('publicSafetyIntro', 'National Legal Services Authority legal aid helpline.'), 'tel:15100'],
                ].map(([number, title, description, href]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-2xl font-extrabold tracking-tight text-[#147a43]">{number}</p><h3 className="mt-2 font-bold text-[#102a43]">{title}</h3><p className="mt-2 min-h-[52px] text-sm leading-relaxed text-slate-600">{description}</p><a href={href} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#147a43] px-4 py-2.5 text-sm font-bold text-[#126b3c] hover:bg-green-50"><Phone className="h-4 w-4" /> Call {number}</a></article>)}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-500">{tr('publicEmergencyNote', 'Helpline availability and coverage may vary by service and location. In an immediate emergency, call 112. QuickHire does not dispatch emergency services or receive these calls.')}</p>
            </div>
          </div>
        </section>
        <section id="contact" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 rounded-3xl border border-slate-200 bg-[#fbfcf8] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
              <div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">{tr('publicContactTitle', 'QUICKHIRE SUPPORT')}</p><h2 className="mt-3 text-3xl font-extrabold text-[#102a43]">{tr('publicContactTitle', 'Need help using QuickHire?')}</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{tr('publicContactBody', 'For account, job, application or platform questions, use Help & Support after signing in. For emergencies, contact the relevant public helpline above—not QuickHire support.')}</p></div>
              <div className="flex flex-wrap gap-3"><button onClick={onRegister} className="rounded-xl bg-[#102a43] px-6 py-3 font-bold text-white">{tr('authRegisterTab', 'Register')}</button><button onClick={onLogin} className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold text-[#102a43]">{tr('authLoginTab', 'Login')}</button></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500"><p>© {new Date().getFullYear()} QuickHire. {tr('appTagline', 'Rural work and workforce management, made simple.')}</p><p className="mx-auto mt-2 max-w-3xl text-xs">{tr('publicDisclaimer', 'QuickHire is an independent employment platform and is not a Government of India or State Government website. Government helpline numbers are provided as public information.')}</p></footer>
      <div className="fixed bottom-4 right-4 z-40"><VoiceAssistanceToggle currentLang={currentLang} /></div>
    </div>
  );
}
