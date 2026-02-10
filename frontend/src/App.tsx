import "./App.css";

function App() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const result = event.results[0][0].transcript;
    console.log(`Result received: ${result}.`);
  };

  return (
    <main className="container">
      <div className="entries"></div>
      <div className="controls">
        <div className="description">
          <h1 className="title">Voice Translation</h1>
          <p>Press record button to start translation</p>
        </div>
        <button
          className="button"
          onClick={() => {
            recognition.start();
          }}
        >
          Record
        </button>
      </div>
    </main>
  );
}

export default App;
