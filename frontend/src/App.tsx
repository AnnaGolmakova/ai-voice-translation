import "./App.css";

function App() {
  return (
    <main className="container">
      <div className="entries"></div>
      <div className="controls">
        <div className="description">
          <h1 className="title">Voice Translation</h1>
          <p>Press record button to start translation</p>
        </div>
        <button className="button">Record</button>
      </div>
    </main>
  );
}

export default App;
