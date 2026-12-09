import React from 'react';
import { ArrowRight, Globe2, Users, Building2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { VoiceAssistanceToggle } from './VoiceAssistanceToggle';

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
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="QuickHire home">
            <img src="/quickhire-logo.svg" alt="" className="h-14 w-14 rounded-2xl object-contain" />
            <span className="hidden sm:block">
              <span className="block text-[27px] font-extrabold leading-none tracking-tight">Quick<span className="text-[#f28c28]">Hire</span></span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-slate-500">Rural work and workforce management, made simple.</span>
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
              <span className="hidden md:inline">Language</span>
              <select aria-label="Language" value={currentLang} onChange={(event) => onLanguageChange(event.target.value)} className="max-w-[105px] bg-transparent outline-none">
                {languages.map((language) => <option key={language} value={language}>{language}</option>)}
              </select>
            </label>
            <button onClick={onRegister} className="rounded-xl border border-[#102a43] bg-white px-4 py-3 text-sm font-bold text-[#102a43] transition hover:bg-slate-50 sm:px-5">Register</button>
            <button onClick={onLogin} className="rounded-xl bg-[#102a43] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1a3d60] sm:px-5">Login</button>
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
                Connecting rural talent with local opportunities
              </h1>
              <p className="mt-7 max-w-[760px] text-lg leading-relaxed text-slate-600 sm:text-xl">
                QuickHire brings workers and employers together to discover work, connect locally and manage assignments with clearer records.
              </p>
              <div className="mt-10 flex flex-wrap gap-3.5">
                <button onClick={onRegister} className="inline-flex items-center gap-3 rounded-2xl bg-[#102a43] px-7 py-4 text-base font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-[#1a3d60]">
                  Register <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={onLogin} className="rounded-2xl border border-slate-300 bg-white px-7 py-4 text-base font-bold text-[#102a43] transition hover:bg-slate-50">Login</button>
              </div>
              <p className="mt-8 flex items-center gap-2.5 text-sm font-medium text-slate-500">
                <CheckCircle2 className="h-5 w-5 text-green-700" />
                A shared platform for job discovery, work coordination and clearer work and wage records.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[660px] rounded-[38px] bg-white p-4 shadow-[0_24px_70px_rgba(16,42,67,0.10)] sm:p-5">
              <div className="rounded-[28px] bg-[#102a43] p-7 text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#f5a64b]">QUICKHIRE</p>
                    <h2 className="mt-3 max-w-[470px] text-2xl font-bold leading-[1.35] sm:text-[28px]">A shared platform for job discovery, work coordination and clearer work and wage records.</h2>
                  </div>
                  <div className="mt-10 hidden rounded-2xl bg-white/10 p-4 text-[#f5b45f] sm:block"><Users className="h-7 w-7" /></div>
                </div>
                <div className="my-6 border-t border-white/15" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Users className="h-7 w-7 text-[#8bd0a6]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#8bd0a6]">FOR WORKERS</p>
                    <p className="mt-1 text-base font-semibold leading-snug">Find work and track work records</p>
                  </div>
                  <div className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                    <Building2 className="h-7 w-7 text-[#f5b45f]" />
                    <p className="mt-4 text-sm font-extrabold tracking-wide text-[#f5b45f]">FOR EMPLOYERS</p>
                    <p className="mt-1 text-base font-semibold leading-snug">Hire local talent and manage work</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/10 p-5 text-sm leading-relaxed text-slate-200">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#8bd0a6]" />
                  <span>Designed for mobile access, with support for English, Hindi, Marathi, Bengali and Telugu.</span>
                </div>
              </div>
              <div className="flex items-center gap-4 px-5 pb-1 pt-5 text-[11px] font-extrabold tracking-[0.2em] text-slate-500">
                <span>FOR WORKERS</span><span className="h-px flex-1 bg-slate-200" /><span>FOR EMPLOYERS</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8">
          <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">ABOUT QUICKHIRE</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Local work. Clearer connections.</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">QuickHire connects rural workers and employers through one platform for discovering opportunities, coordinating assignments and keeping clearer work records.</p>
        </section>
        <section id="how-it-works" className="scroll-mt-28 bg-white py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">GET STARTED</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">How it works</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ['01', 'Create your account', 'Register and choose the role that matches how you use QuickHire.'],
                ['02', 'Connect locally', 'Workers discover opportunities and employers find local talent.'],
                ['03', 'Coordinate work', 'Manage assignments and keep work and wage records together.'],
              ].map(([number, title, description]) => <article key={number} className="rounded-2xl border border-slate-200 bg-[#fbfcf8] p-6"><span className="text-sm font-extrabold text-green-700">{number}</span><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-slate-600">{description}</p></article>)}
            </div>
          </div>
        </section>
        <section id="features" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8">
          <p className="text-xs font-extrabold tracking-[0.18em] text-green-700">PLATFORM FEATURES</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Tools for both sides of local work</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 p-6"><Users className="h-7 w-7 text-green-700" /><h3 className="mt-4 text-xl font-bold">For workers</h3><p className="mt-2 text-slate-600">Discover local work opportunities and keep track of assignments and work history.</p></article>
            <article className="rounded-2xl border border-slate-200 p-6"><Building2 className="h-7 w-7 text-amber-600" /><h3 className="mt-4 text-xl font-bold">For employers</h3><p className="mt-2 text-slate-600">Find local workers, coordinate jobs and maintain clearer wage and work records.</p></article>
          </div>
        </section>
        <section id="faq" className="scroll-mt-28 bg-white py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><h2 className="text-3xl font-extrabold">Frequently asked questions</h2><div className="mt-8 grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">Who can use QuickHire?</h3><p className="mt-2 text-slate-600">Rural workers and employers looking to connect around local work opportunities.</p></div><div><h3 className="font-bold">How do I access my dashboard?</h3><p className="mt-2 text-slate-600">Register or log in. QuickHire opens the dashboard associated with your account role.</p></div></div></div></section>
        <section id="safety" className="scroll-mt-28 bg-[#f2f7f2] py-20"><div className="mx-auto max-w-6xl px-5 sm:px-8"><ShieldCheck className="h-8 w-8 text-green-700" /><h2 className="mt-3 text-3xl font-extrabold">Safety and trust</h2><p className="mt-3 max-w-3xl text-slate-600">QuickHire keeps account access role-based and supports clearer records for work coordination and wage tracking.</p></div></section>
        <section id="contact" className="scroll-mt-28 px-5 py-20 text-center sm:px-8"><h2 className="text-3xl font-extrabold">Ready to get started?</h2><p className="mt-3 text-slate-600">Create an account or log in to continue to your QuickHire dashboard.</p><div className="mt-7 flex justify-center gap-3"><button onClick={onRegister} className="rounded-xl bg-[#102a43] px-6 py-3 font-bold text-white">Register</button><button onClick={onLogin} className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-bold">Login</button></div></section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} QuickHire. Rural work and workforce management, made simple.</footer>
      <div className="fixed bottom-4 right-4 z-40"><VoiceAssistanceToggle currentLang={currentLang} /></div>
    </div>
  );
}
