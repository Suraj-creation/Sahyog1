'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, Volume2, X } from 'lucide-react';

interface VoiceAssistantProps {
  userPhone: string;
}

export default function VoiceAssistant({ userPhone }: VoiceAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [showPanel, setShowPanel] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'hi-IN';

        recognitionRef.current.onstart = () => setIsListening(true);
        recognitionRef.current.onend = () => setIsListening(false);
        recognitionRef.current.onresult = (event: any) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptPart = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              setTranscript(transcriptPart);
              handleVoiceCommand(transcriptPart);
            } else {
              interim += transcriptPart;
            }
          }
        };
      }
    }
  }, []);

  const handleVoiceCommand = async (command: string) => {
    try {
      const response = await fetch('/api/voice/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command, phone: userPhone }),
      });
      const data = await response.json();
      setResponse(data.response);
      speakResponse(data.response);
    } catch (error) {
      console.error('Error processing voice command:', error);
    }
  };

  const speakResponse = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
    }
  };

  return (
    <>
      {/* Floating Voice Button */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center z-40 transition-all"
      >
        <Mic className="w-8 h-8" />
      </button>

      {/* Voice Assistant Panel */}
      {showPanel && (
        <Card className="fixed bottom-24 right-8 w-96 p-6 shadow-2xl z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">SATHI - Your AI Assistant</h3>
            <button onClick={() => setShowPanel(false)} className="text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Listening Status */}
            <div className={`p-4 rounded-lg ${isListening ? 'bg-red-50 border-2 border-red-300' : 'bg-gray-50'}`}>
              <p className="text-sm font-medium text-gray-700 mb-2">
                {isListening ? '🎤 Listening...' : '🔇 Ready to listen'}
              </p>
              {transcript && (
                <p className="text-sm text-gray-600 italic">"{transcript}"</p>
              )}
            </div>

            {/* Response */}
            {response && (
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">{response}</p>
              </div>
            )}

            {/* Controls */}
            <div className="flex gap-2">
              <Button
                onClick={toggleListening}
                className={`flex-1 gap-2 ${isListening ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                <Mic className="w-4 h-4" />
                {isListening ? 'Stop' : 'Start'}
              </Button>
              {response && (
                <Button
                  onClick={() => speakResponse(response)}
                  variant="outline"
                  className="flex-1 gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  Repeat
                </Button>
              )}
            </div>

            {/* Help Text */}
            <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded">
              <p className="font-semibold mb-1">Try saying:</p>
              <ul className="space-y-1">
                <li>• "Show me job opportunities"</li>
                <li>• "File a grievance"</li>
                <li>• "Learn new skills"</li>
                <li>• "Check my status"</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
