import type { SpeechRecognition } from "@types/dom-speech-recognition";

interface Window {
  SpeechRecognition: SpeechRecognition;
  webkitSpeechRecognition: SpeechRecognition;
}
