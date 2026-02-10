import "./App.css";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { useWebSocket } from "./hooks/useWebSocket";
import Indicator from "./components/Indicator/Indicator";

function App() {
  useWebSocket();

  const { isRecording, startRecognition, stopRecognition, error } =
    useSpeechRecognition();

  const toggleRecorder = () => {
    if (!isRecording) {
      startRecognition();
    } else {
      stopRecognition();
    }
  };

  return (
    <main className="container">
      <div className="entries"></div>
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
