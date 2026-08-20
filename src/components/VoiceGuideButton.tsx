import React from 'react';
import { useApp } from '../context/AppContext';
import { Volume2, VolumeX, Mic, MicOff, Sparkles } from 'lucide-react';

interface VoiceGuideButtonProps {
  textToRead?: string;
  customLabel?: string;
  className?: string;
  allowVoiceInput?: boolean;
  onVoiceInputResult?: (transcript: string) => void;
}

export default function VoiceGuideButton({
  textToRead,
  customLabel,
  className = '',
  allowVoiceInput = false,
  onVoiceInputResult
}: VoiceGuideButtonProps) {
  const { isSpeaking, speakText, stopSpeaking, isListening, startVoiceInput, stopVoiceInput, t } = useApp();

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (textToRead) {
      speakText(textToRead);
    }
  };

  const handleToggleVoiceInput = () => {
    if (isListening) {
      stopVoiceInput();
    } else if (onVoiceInputResult) {
      startVoiceInput(onVoiceInputResult);
    }
  };

  return (
    <div className={`flex items-center flex-wrap gap-2 ${className}`}>
      {/* Audio Playback Button */}
      {textToRead && (
        <button
          type="button"
          onClick={handleToggleSpeak}
          aria-label={isSpeaking ? t.voiceStop : (customLabel || t.voiceStartPrompt)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
            isSpeaking
              ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/30'
              : 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:text-white'
          }`}
        >
          {isSpeaking ? (
            <>
              <VolumeX className="w-4 h-4" />
              <span>{t.voiceStop}</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span>{customLabel || t.voiceStartPrompt}</span>
            </>
          )}
        </button>
      )}

      {/* Voice Dictation Input for Blind/Hands-free Users */}
      {allowVoiceInput && onVoiceInputResult && (
        <button
          type="button"
          onClick={handleToggleVoiceInput}
          aria-label={isListening ? t.voiceInputListening : t.voiceInputStart}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
            isListening
              ? 'bg-amber-500 text-gray-950 animate-bounce shadow-amber-500/30'
              : 'bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 hover:text-white'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4 text-gray-950 animate-spin" />
              <span>{t.voiceInputListening}</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-emerald-400" />
              <span>{t.voiceInputStart}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
