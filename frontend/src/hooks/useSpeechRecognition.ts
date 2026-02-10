import { useRef, useState } from "react";

export const useSpeechRecognition = (callback: (text: string) => void) => {
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const initSpeechRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      throw new Error("Speech recognition is not supported in your browser");
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      callback(result);
      console.log(`Result received: ${result}.`);
    };

    recognition.onspeechend = () => {
      recognition.stop();
      setIsRecording(false);
    };

    recognition.onerror = (event) => {
      setError(event.error);
      setIsRecording(false);
    };
  };

  const startRecognition = () => {
    try {
      if (recognitionRef.current === null) {
        initSpeechRecognition();
      }
      recognitionRef.current?.start();
      setError(null);
      setIsRecording(true);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unknown recognition error",
      );
    }
  };

  const stopRecognition = () => {
    recognitionRef.current?.stop();
  };

  return { isRecording, startRecognition, stopRecognition, error };
};
