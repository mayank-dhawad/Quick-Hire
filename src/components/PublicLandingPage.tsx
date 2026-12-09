import React, { useState } from 'react';
import { ArrowRight, Globe2, Users, Building2, ShieldCheck, CheckCircle2, BriefcaseBusiness, ClipboardCheck, Wallet, Search, UserRoundCheck, CalendarCheck, Bell, भाषा / Languages, CircleCheck, Phone, Siren } from 'lucide-react';
import { VoiceAssistanceToggle } from './VoiceAssistanceToggle';

interface PublicLandingPageProps {
  currentLang: string;
  languages: string[];
  onभाषा / LanguageChange: (language: string) => void;
  onLog in: () => void;
  onJoin now: () => void;
}

export function PublicLandingPage({
  currentLang,
  languages,
  onभाषा / LanguageChange,
  onLog in,
  onJoin now,
}: PublicLandingPageProps) {
  const [journeyRole, setJourneyRole] = useState<'worker' | 'employer'>('worker');
  const [featureRole, setFeatureRole] = useState<'worker' | 'employer' | 'shared'>('worker');

  const sections = [
    { label: 'About', id: 'about' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'Features', id: 'features' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Safety', id: 'safety' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-[#fbfcf8] text-[#102a43] font-sans">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="border-b border-slate-200 bg-[#102a43] px-5 py-2 text-xs font-semibold text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <span className="tracking-wide">QuickHire | Find work nearby • Hire workers nearby</span>
            <a href="tel:112" className="inline-flex items-center gap-2 rounded-full bg-[#b42318] px-3 py-1.5 font-extrabold text-white hover:bg-[#912018]" aria-label="Call national emergency helpline 112">
              <Siren className="h-3.5 w-3.5" /> Emergency: Call 112
            </a>
          </div>
        </div>
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="QuickHire home">
            <img src="/quickhire-logo.svg" alt="" className="h-14 w-14 rounded-2xl object-contain" />
            <span className="hidden sm:block">
              <span className="block text-[27px] font-extrabold leading-none tracking-tight">Quick<span className="text-[#f28c28]">Hire</span></span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-slate-500">Work near home. Hire nearby.</span>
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
              <span className="hidden md:inline">भाषा / Language</span>
              <select aria-label="भाषा / Language" value={currentLang} onChange={(event) => onभाषा / LanguageChange(event.target.value)} className="max-w-[105px] bg-transparent outline-none">
                {languages.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </label>
            <button onClick={onJoin now} className="rounded-xl border border-[#102a43] bg-white px-4 py-3 text-sm font-bold text-[#102a43] transition hover:bg-slate-50 sm:px-5">Join now</button>
            <button onClick={onLog in} className="rounded-xl bg-[#102a43] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a3d60] sm:px-5">Log in</button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-gradient-to-r from-white via-[#fbfcf8] to-[#eaf5eb]">
          <div className="mx-auto grid min-h-[600px] max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:px-12 lg:py-20">
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#147a43] shadow-sm sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                WORK AND JOBS NEAR YOUR HOME
              </div>
              <h1 className="max-w-[780px] text-[clamp(2.5rem,4.4vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#102a43]">
                Find work nearby. Hire workers nearby.
              </h1>
              <p className="mt-7 max-w-[760px] text-lg leading-relaxed text-slate-600 sm:text-xl">
                Looking for daily work? Need workers for your farm, house or construction work? QuickHire helps local people connect.
              </p>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <button onClick={onJoin now} className="inline-flex items-center gap-3 rounded-2xl bg-[#102a43] px-7 py-4 text-lg font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-[#1a3d60]">
                  Join now <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={onLog in} className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-base font-bold text-[#102a43] transition hover:bg-slate-50">Log in</button>
              </div>
              <p className="mt-8 flex items-center gap-2.5 text-sm font-medium text-slate-500">
                <CheckCircle2 className="h-5 w-5 text-green-700" />
                A simple place to find work or people for work.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[660px] rounded-3xl bg-white p-4 shadow-[0_24px_70px_rgba(16,42,67,0.10)] sm:p-5">
              <div className="rounded-2xl bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wide text-[#f5a64b]">QUICKHIRE</p>
                    <h2 className="mt-3 max-w-[470px] text-2xl font-bold leading-[1.35] sm:text-[28px]">A simple place to find work or people for work.</h2>
                  </div>
                  <div className="mt-10 hidden rounded-2xl bg-white/10 p-4 text-[#f5b45f] sm:block"><Users className="h-7 w-7" /></div>
                </div>
                <div className="my-6 border-t border-white/15" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-5">
                    <Users className="h-7 w-7 text-[#8bd0a6]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#8bd0a6]">LOOKING FOR WORK</p>
                    <p className="mt-1 text-base font-semibold leading-snug">Find nearby work</p>
                  </div>
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Building2 className="h-7 w-7 text-[#f5b45f]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#f5b45f]">NEED WORKERS</p>
                    <p className="mt-1 text-base font-semibold leading-snug">Find people for your work</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-sm leading-relaxed text-slate-200">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#8bd0a6]" />
                  <span>Use on your phone. Choose a language you know.</span>
                </div>
              </div>
              <div className="flex items-center gap-4 px-5 pb-1 pt-5 text-[11px] font-extrabold tracking-wide text-slate-500">
                <span>LOOKING FOR WORK</span><span className="h-px flex-1 bg-slate-200" /><span>NEED WORKERS</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8">
          <p className="text-xs font-extrabold tracking-wide text-green-700">ABOUT QUICKHIRE</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Work opportunities close to home</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">Farmers, builders, shop owners and families can find workers nearby. Workers can find jobs that match their skills.</p>
        </section>
        <section id="how-it-works" className="scroll-mt-28 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">EASY STEPS</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">How to use QuickHire</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">Choose what you need. Follow four simple steps.</p>
              <div className="mt-7 inline-flex rounded-2xl bg-slate-100 p-1.5" role="group" aria-label="Choose your QuickHire journey">
                <button type="button" onClick={() => setJourneyRole('worker')} aria-pressed={journeyRole === 'worker'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'worker' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>I need work</button>
                <button type="button" onClick={() => setJourneyRole('employer')} aria-pressed={journeyRole === 'employer'} className={`rounded-xl px-5 py-3 text-sm font-bold transition ${journeyRole === 'employer' ? 'bg-[#102a43] text-white shadow' : 'text-slate-600 hover:bg-white'}`}>I need workers</button>
              </div>
            </div>
            <div className="mt-12 grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
              <div className="rounded-3xl bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#8bd0a6]">{journeyRole === 'worker' ? <Users className="h-6 w-6" /> : <Building2 className="h-6 w-6 text-[#f5b45f]" />}</div>
                <p className="mt-6 text-xs font-extrabold tracking-[0.18em] text-[#f5b45f]">{journeyRole === 'worker' ? 'LOOKING FOR WORK' : 'NEED WORKERS'}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{journeyRole === 'worker' ? 'Find work near you.' : 'Find workers for your farm, home or site.'}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{journeyRole === 'worker' ? 'Tell us what work you can do, see nearby jobs and contact employers.' : 'Tell us what work needs doing, find nearby workers and manage the job.'}</p>
                <button type="button" onClick={onJoin now} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#102a43] hover:bg-slate-100">Join QuickHire <ArrowRight className="h-4 w-4" /></button>
              </div>
              <div className="space-y-3">
                {(journeyRole === 'worker' ? [
                  ['01', 'Tell us about yourself', 'Choose the work you know—farm work, digging, driving, brickwork, painting, plumbing or other skills.', Users],
                  ['02', 'Find nearby work', 'See the type of work, place, days and daily pay before you apply.', Search],
                  ['03', 'Apply for the job', 'Show the employer you are interested and check your application.', ClipboardCheck],
                  ['04', 'Finish work and check payment', 'See your completed work and the wages recorded for it.', Wallet],
                ] : [
                  ['01', 'Tell us about your work', 'Add your name and location so nearby workers can find your job.', Building2],
                  ['02', 'Post the work', 'Tell workers what needs doing, where, when and how much you will pay.', BriefcaseBusiness],
                  ['03', 'Choose workers', 'See who applied and choose the people you need.', UserRoundCheck],
                  ['04', 'Manage the work', 'Keep track of the job, workers and wages.', CalendarCheck],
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
        <section id="features" className="scroll-mt-28 bg-[#f5f8f5] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">TOOLS TO MAKE WORK EASIER</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">What can you do on QuickHire?</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">Choose worker or employer to see what you can do.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter features by role">
                {([{id:'worker',label:'I need work'},{id:'employer',label:'I need workers'},{id:'shared',label:'For everyone'}] as const).map(option => <button type="button" key={option.id} onClick={() => setFeatureRole(option.id)} aria-pressed={featureRole === option.id} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${featureRole === option.id ? 'border-[#102a43] bg-[#102a43] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#102a43]'}`}>{option.label}</button>)}
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(featureRole === 'worker' ? [
                ['Find work nearby', 'See jobs near your village or town and check the pay and work details.', Search],
                ['Check your applications', 'Know if an employer has seen or accepted your application.', ClipboardCheck],
                ['Past work', 'See the jobs you have finished.', BriefcaseBusiness],
                ['Wages and payments', 'Check the wages and payments recorded for your work.', Wallet],
                ['Your work details', 'Update your skills, village and the kind of work you can do.', Users],
              ] : featureRole === 'employer' ? [
                ['Post work', 'Tell nearby workers what work you have and how much you will pay.', BriefcaseBusiness],
                ['Find nearby workers', 'Find people with the skills you need in your area.', Search],
                ['See who wants the job', 'Check your applications and select workers for your jobs.', UserRoundCheck],
                ['Manage your workers', 'Know who is working and what work is complete.', CalendarCheck],
                ['Wage details', 'Keep a record of wages agreed and payments made.', Wallet],
              ] : [
                ['Updates', 'Get updates about jobs, applications and work.', Bell],
                ['भाषा / Your language', 'Choose from the languages available on QuickHire.', भाषा / Languages],
                ['Your account', 'Update your name, phone number and other details.', Users],
                ['Get help', 'Find help if you have a problem using QuickHire.', ShieldCheck],
              ]).map(([title, description, Icon]) => <article key={title as string} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700"><Icon className="h-5 w-5" /></div><h3 className="mt-4 text-lg font-bold">{title as string}</h3><p className="mt-2 leading-relaxed text-slate-600">{description as string}</p><div className="mt-5 flex items-center gap-2 text-sm font-bold text-green-700">See this after joining <CircleCheck className="h-4 w-4" /></div></article>)}
            </div>
            <div className="mt-9 rounded-2xl border border-green-200 bg-white p-5 text-center sm:p-6">
              <p className="font-semibold text-[#102a43]">Ready to get started?</p>
              <p className="mt-1 text-sm text-slate-600">Join QuickHire to find work or hire workers.</p>
              <button type="button" onClick={onJoin now} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-5 py-3 font-bold text-white hover:bg-[#1a3d60]">Join now now <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </section>
        <section id="faq" className="scroll-mt-28 bg-white py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-3xl font-extrabold">Common questions</h2><div className="mt-8 grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">Who can use QuickHire?</h3><p className="mt-2 text-slate-600">Farmers, construction workers, masons, drivers, painters, plumbers, shop owners and people who need workers.</p></div><div><h3 className="font-bold">How do I start?</h3><p className="mt-2 text-slate-600">Join now or log in. QuickHire opens the dashboard associated with your account role.</p></div></div></div></section>
        <section id="safety" className="scroll-mt-28 border-y border-slate-200 bg-[#f2f7f2] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-red-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-red-800"><Siren className="h-4 w-4" /> Emergency assistance</div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#102a43] sm:text-3xl">Need help right now?</h2>
                <p className="mt-2 leading-relaxed text-slate-600">For police, fire or ambulance emergency help, call 112.</p>
              </div>
              <a href="tel:112" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-[#b42318] px-7 py-5 text-xl font-extrabold text-white shadow-md transition hover:bg-[#912018]"><Phone className="h-6 w-6" /> Call 112</a>
            </div>
            <div className="mt-12">
              <div className="flex items-center gap-3"><ShieldCheck className="h-8 w-8 text-green-700" /><div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">SAFETY, SUPPORT & TRUST</p><h2 className="mt-1 text-3xl font-extrabold text-[#102a43]">Important helpline numbers</h2></div></div>
              <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">These are government help numbers. You can tap a number to call. They are not QuickHire phone lines.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['112', 'Emergency help', 'Police, fire or ambulance.', 'tel:112'],
                  ['181', 'Help for women', 'Help for women who need support.', 'tel:181'],
                  ['1098', 'Help for children', 'Help for a child who needs care or protection.', 'tel:1098'],
                  ['1930', 'Online fraud help', 'Report money fraud or other online crime.', 'tel:1930'],
                  ['15100', 'Free legal help', 'Get information about free legal help.', 'tel:15100'],
                ].map(([number, title, description, href]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-2xl font-extrabold tracking-tight text-[#147a43]">{number}</p><h3 className="mt-2 font-bold text-[#102a43]">{title}</h3><p className="mt-2 min-h-[52px] text-sm leading-relaxed text-slate-600">{description}</p><a href={href} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#147a43] px-4 py-2.5 text-sm font-bold text-[#126b3c] hover:bg-green-50"><Phone className="h-4 w-4" /> Call {number}</a></article>)}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-slate-500">Helpline availability and coverage may vary by service and location. In an immediate emergency, call 112. QuickHire does not dispatch emergency services or receive these calls.</p>
            </div>
          </div>
        </section>
        <section id="contact" className="scroll-mt-28 bg-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 rounded-3xl border border-slate-200 bg-[#fbfcf8] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
              <div><p className="text-xs font-extrabold tracking-[0.18em] text-green-800">QUICKHIRE SUPPORT</p><h2 className="mt-3 text-3xl font-extrabold text-[#102a43]">Need help with QuickHire?</h2><p className="mt-3 max-w-2xl leading-relaxed text-slate-600">For help with your account, jobs or applications, log in and use Help & Support. For emergencies, call the government helpline numbers above.</p></div>
              <div className="flex flex-wrap gap-3"><button onClick={onJoin now} className="rounded-xl bg-[#102a43] px-6 py-3 font-bold text-white">Join now</button><button onClick={onLog in} className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold text-[#102a43]">Log in</button></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500"><p>© {new Date().getFullYear()} QuickHire. Work near home. Hire nearby.</p><p className="mx-auto mt-2 max-w-3xl text-xs">QuickHire is an independent job service. It is not a Government of India or State Government website. Government helpline numbers are shared for public information.</p></footer>
      <div className="fixed bottom-4 right-4 z-40"><VoiceAssistanceToggle currentLang={currentLang} /></div>
    </div>
  );
}
