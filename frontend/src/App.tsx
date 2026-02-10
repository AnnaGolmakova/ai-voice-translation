import "./App.css";
import { useEffect } from "react";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { useWebSocket } from "./hooks/useWebSocket";
import { useTranslationStore } from "./store/useTranslationStore";
import type { TranslationResponse } from "../../types/types";
import Indicator from "./components/Indicator/Indicator";
import TranslationList from "./components/TranslationList/TranslationList";

function App() {
  const { list, addTranslationRequest, updateTranslation } =
    useTranslationStore();
  const { send, subscribe } = useWebSocket();

  const requestTranslation = (text: string) => {
    const id = addTranslationRequest(text);
    send("request_translation", { original: text, id });
  };

  const { isRecording, startRecognition, stopRecognition, error } =
    useSpeechRecognition(requestTranslation);

  const toggleRecorder = () => {
    if (!isRecording) {
      startRecognition();
    } else {
      stopRecognition();
    }
  };

  useEffect(() => {
    const unsubscribe = subscribe("translation", (data: unknown) => {
      const result = data as TranslationResponse;
      console.log("Translation result", result);
      updateTranslation(result.id, result.translation);
    });

    return () => {
      unsubscribe();
    };
  }, [subscribe, updateTranslation]);

  return (
    <main className="container">
      <div className="entries">
        <TranslationList />
      </div>
      <div className="controls">
        <div className="description">
          <h1 className="title">Voice Translation</h1>
          <p>Press record button to start translation</p>
        </div>
        <Indicator animated={isRecording} />
        {error && <p className="error">{error}</p>}
        <button className="button" onClick={toggleRecorder}>
          {isRecording ? "Stop" : "Record"}
        </button>
      </div>
    </main>
  );
}

export default App;
