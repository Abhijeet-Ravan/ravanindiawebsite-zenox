import { useCallback, useEffect, useState } from "react";

/**
 * @param {number} activeLang
 * @param {Array<{sample:string, code:string}>} languages
 */
export function useSpeechSynthesis(activeLang, languages) {
  const [playingLang, setPlayingLang] = useState(false);

  const playLanguage = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    if (playingLang) {
      window.speechSynthesis.cancel();
      setPlayingLang(false);
      return;
    }
    const lang = languages[activeLang];
    if (!lang) return;
    const utt = new SpeechSynthesisUtterance(lang.sample);
    utt.lang = lang.code;
    utt.rate = 0.88;
    utt.pitch = 1.05;
    utt.onend = () => setPlayingLang(false);
    utt.onerror = () => setPlayingLang(false);
    window.speechSynthesis.speak(utt);
    setPlayingLang(true);
  }, [activeLang, languages, playingLang]);

  useEffect(() => {
    window.speechSynthesis?.cancel();

    const id = window.setTimeout(() => {
      setPlayingLang(false);
    }, 0);

    return () => window.clearTimeout(id);
  }, [activeLang]);

  return { playingLang, playLanguage };
}
