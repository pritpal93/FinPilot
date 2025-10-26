import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import type { LiveSession, LiveServerMessage, Blob } from "@google/genai";
import type { ChatMessage } from '../types';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

// --- Audio Helper Functions ---
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function createBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

const systemInstruction = `You are FinPilot AI, a helpful and friendly financial assistant. Your goal is to explain complex financial topics to beginners in a simple, clear, and encouraging way. Avoid jargon where possible, or explain it if you must use it. You are not a certified financial advisor and cannot give personalized financial advice. For your very first message, and only your first message, start with a friendly greeting and then include this disclaimer: "Please remember, I am an AI assistant and not a certified financial advisor. All information provided is for educational purposes only." Do not repeat this disclaimer in subsequent messages. Keep your spoken responses concise.`;


const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Refs for audio processing and session management
  const sessionRef = useRef<LiveSession | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Refs for managing streaming transcription
  const currentInputTranscriptionRef = useRef('');
  const currentOutputTranscriptionRef = useRef('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(scrollToBottom, [messages]);

  const stopSession = async () => {
    setIsListening(false);
    setIsSessionActive(false);

    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if(sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
      await inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
      await outputAudioContextRef.current.close();
      outputAudioContextRef.current = null;
    }

    // Stop any ongoing playback
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const startSession = async () => {
    setError(null);
    setMessages([]);
    setIsListening(true);

    try {
      if (!process.env.API_KEY) throw new Error("API key not configured.");
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // FIX: Cast window to `any` to allow access to `webkitAudioContext` for broader browser compatibility, resolving TypeScript error.
      inputAudioContextRef.current = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: systemInstruction,
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setIsSessionActive(true);
            sourceRef.current = inputAudioContextRef.current!.createMediaStreamSource(stream);
            scriptProcessorRef.current = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            sourceRef.current.connect(scriptProcessorRef.current);
            scriptProcessorRef.current.connect(inputAudioContextRef.current!.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Transcription
            if (message.serverContent?.inputTranscription) {
              const text = message.serverContent.inputTranscription.text;
              currentInputTranscriptionRef.current += text;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === 'user') {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { ...last, content: currentInputTranscriptionRef.current };
                  return newMessages;
                }
                return [...prev, { role: 'user', content: currentInputTranscriptionRef.current }];
              });
            } else if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text;
              currentOutputTranscriptionRef.current += text;
               setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === 'model') {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { ...last, content: currentOutputTranscriptionRef.current };
                  return newMessages;
                }
                return [...prev, { role: 'model', content: currentOutputTranscriptionRef.current }];
              });
            }

            if(message.serverContent?.turnComplete) {
                currentInputTranscriptionRef.current = '';
                currentOutputTranscriptionRef.current = '';
            }

            // Handle Audio Playback
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
              const source = outputAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputAudioContextRef.current.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }
          },
          onerror: (e: ErrorEvent) => {
            console.error('Session error:', e);
            setError("A session error occurred. Please try again.");
            stopSession();
          },
          onclose: () => {
             // Session closed by server.
          },
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Failed to start voice session:", err);
      const message = err instanceof Error ? err.message : "An unknown error occurred.";
      if (message.includes('permission denied')) {
        setError("Microphone permission denied. Please enable it in your browser settings.");
      } else {
        setError("Could not start the voice assistant. Please check your microphone and try again.");
      }
      setIsListening(false);
    }
  };

  useEffect(() => {
    // Cleanup on component unmount or when modal is closed
    if (!isOpen) {
      stopSession();
    }
  }, [isOpen]);

  const handleMicClick = () => {
    if (isSessionActive) {
      stopSession();
    } else {
      startSession();
    }
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="glass-pane w-full max-w-2xl h-[85vh] rounded-2xl flex flex-col transform transition-all duration-300 ease-in-out animate-fadeInContent">
        <header className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <h3 className="text-lg font-semibold text-white">FinPilot AI Assistant</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <main className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.length === 0 && !isSessionActive && (
              <div className="text-center text-gray-400 pt-10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                  <p className="mt-2">Press the microphone to start a conversation.</p>
              </div>
          )}
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md lg:max-w-lg px-4 py-2.5 rounded-2xl ${msg.role === 'user' ? 'bg-teal-600 text-white' : 'bg-gray-700/80 text-gray-200'}`}>
                <p className="whitespace-pre-wrap">{msg.content || '...'}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </main>
        
        {error && <div className="p-4 text-sm text-red-300 bg-red-900/30 border-t border-gray-700/50 text-center">{error}</div>}

        <footer className="p-4 border-t border-gray-700/50 flex flex-col items-center justify-center">
          <button
            onClick={handleMicClick}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-4 ${
                isListening 
                ? 'bg-red-500 hover:bg-red-600 focus:ring-red-500/50' 
                : 'bg-teal-500 hover:bg-teal-600 focus:ring-teal-500/50'
            }`}
            style={isListening ? {
                animation: 'pulse-glow 2s infinite ease-in-out',
                '--glow-color': 'rgba(239, 68, 68, 0.6)'
            } : {}}
            aria-label={isListening ? 'Stop conversation' : 'Start conversation'}
          >
            {isListening && <div className="w-5 h-5 bg-white rounded-sm"></div>}
            {!isListening && <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}
          </button>
          <p className="text-xs text-gray-400 mt-2.5">
            {isSessionActive ? "Session is active. Press to stop." : "Press the button to talk."}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Chatbot;
