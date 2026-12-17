export enum SpeechSpeed {
  SLOW = 'SLOW',
  NORMAL = 'NORMAL',
  FAST = 'FAST',
}

export const SPEECH_SPEED_META: Record<SpeechSpeed, { rate: number; label: string }> = {
  [SpeechSpeed.SLOW]: { rate: 0.8, label: '0.8×' },
  [SpeechSpeed.NORMAL]: { rate: 1.0, label: '1.0×' },
  [SpeechSpeed.FAST]: { rate: 1.25, label: '1.25×' },
};

export interface TtsUiState {
  isReady: boolean;
  isSpeaking: boolean;
  activeItemId: string | null;
  speakingInHindi: boolean;
  speed: SpeechSpeed;
  statusMessage: string | null;
}

type Listener = (state: TtsUiState) => void;

function chunkText(text: string, maxLen = 650): string[] {
  if (text.length <= maxLen) return [text];
  const sentences = text.split(/(?<=[.!?।])\s+/);
  const result: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (current.length + sentence.length + 1 <= maxLen) {
      current = current ? `${current} ${sentence}` : sentence;
    } else {
      if (current) {
        result.push(current);
        current = '';
      }
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        for (let start = 0; start < sentence.length; start += maxLen) {
          result.push(sentence.slice(start, start + maxLen));
        }
      }
    }
  }
  if (current) result.push(current);
  return result;
}

export class BptTtsManager {
  private state: TtsUiState;
  private listeners = new Set<Listener>();
  private batchToken = 0;

  constructor() {
    const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.state = {
      isReady: supported,
      isSpeaking: false,
      activeItemId: null,
      speakingInHindi: false,
      speed: SpeechSpeed.NORMAL,
      statusMessage: supported
        ? null
        : 'Text-to-Speech is unavailable in this browser.',
    };
  }

  getState(): TtsUiState {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private update(patch: Partial<TtsUiState>): void {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((fn) => fn(this.state));
  }

  private selectVoice(inHindi: boolean): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const preferred = inHindi
      ? ['hi-IN', 'hi', 'en-IN', 'en-US']
      : ['en-IN', 'en-US', 'en-GB', 'en'];

    for (const tag of preferred) {
      const exact = voices.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
      if (exact) return exact;
      const prefix = voices.find((v) =>
        v.lang.toLowerCase().startsWith(tag.toLowerCase())
      );
      if (prefix) return prefix;
    }
    return voices[0] ?? null;
  }

  speak(itemId: string, text: string, inHindi: boolean): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.update({
        isReady: false,
        statusMessage: 'Text-to-Speech is unavailable in this browser.',
      });
      return;
    }

    if (
      this.state.isSpeaking &&
      this.state.activeItemId === itemId &&
      this.state.speakingInHindi === inHindi
    ) {
      this.stop();
      return;
    }

    window.speechSynthesis.cancel();
    const cleaned = text
      .replace(/•/g, '. ')
      .replace(/→/g, ', ')
      .replace(/\n/g, '. ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) return;

    const chunks = chunkText(cleaned, 650);
    const token = ++this.batchToken;
    const voice = this.selectVoice(inHindi);
    const rate = SPEECH_SPEED_META[this.state.speed].rate;

    this.update({
      isSpeaking: true,
      activeItemId: itemId,
      speakingInHindi: inHindi,
      statusMessage: null,
    });

    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = inHindi ? 'hi-IN' : 'en-IN';
      if (voice) utterance.voice = voice;
      utterance.rate = rate;
      utterance.pitch = 1.0;

      if (index === chunks.length - 1) {
        utterance.onend = () => {
          if (this.batchToken === token) {
            this.update({ isSpeaking: false, activeItemId: null });
          }
        };
      }
      utterance.onerror = () => {
        if (this.batchToken === token) {
          this.update({ isSpeaking: false, activeItemId: null });
        }
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  stop(): void {
    this.batchToken++;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.update({ isSpeaking: false, activeItemId: null });
  }

  cycleSpeed(): void {
    const next =
      this.state.speed === SpeechSpeed.SLOW
        ? SpeechSpeed.NORMAL
        : this.state.speed === SpeechSpeed.NORMAL
          ? SpeechSpeed.FAST
          : SpeechSpeed.SLOW;
    this.update({ speed: next });
  }
}
