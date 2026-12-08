import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getVoiceAssistanceEnabled, setVoiceAssistanceEnabled, subscribeToVoiceAssistance } from '../lib/speech';
import { normalizeLanguage } from '../lib/translations';

const labels: Record<string, { name: string; on: string; off: string; turnOn: string; turnOff: string }> = {
  English: { name: 'Voice assistance', on: 'On', off: 'Off', turnOn: 'Turn on', turnOff: 'Turn off' },
  'हिंदी (Hindi)': { name: 'आवाज़ सहायता', on: 'चालू', off: 'बंद', turnOn: 'चालू करें', turnOff: 'बंद करें' },
  'मराठी (Marathi)': { name: 'आवाज सहाय्य', on: 'चालू', off: 'बंद', turnOn: 'चालू करा', turnOff: 'बंद करा' },
  'বাংলা (Bengali)': { name: 'ভয়েস সহায়তা', on: 'চালু', off: 'বন্ধ', turnOn: 'চালু করুন', turnOff: 'বন্ধ করুন' },
  'తెలుగు (Telugu)': { name: 'వాయిస్ సహాయం', on: 'ఆన్', off: 'ఆఫ్', turnOn: 'ఆన్ చేయండి', turnOff: 'ఆఫ్ చేయండి' },
};

export function VoiceAssistanceToggle({ currentLang = 'English' }: { currentLang?: string }) {
  const [enabled, setEnabled] = useState(() => getVoiceAssistanceEnabled());
  useEffect(() => subscribeToVoiceAssistance(setEnabled), []);
  const copy = labels[normalizeLanguage(currentLang)] || labels.English;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={`${copy.name}: ${enabled ? copy.on : copy.off}. ${enabled ? copy.turnOff : copy.turnOn}`}
      onClick={() => setVoiceAssistanceEnabled(!enabled)}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${enabled ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'}`}
      title={`${copy.name}: ${enabled ? copy.on : copy.off}`}
    >
      {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      <span>{copy.name}</span>
      <span className="font-extrabold">{enabled ? copy.on : copy.off}</span>
      <span className="inline text-[10px]">· {enabled ? copy.turnOff : copy.turnOn}</span>
    </button>
  );
}
