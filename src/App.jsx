import { useState, useEffect } from 'react';
import AskQuestion from './components/AskQuestion';
import QuestionCard from './components/QuestionCard';
import { getQuestions } from './api';
import './App.css';

function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQuestions = async () => {
    setError('');
    try {
      const res = await getQuestions();
      setQuestions(res.data);
    } catch {
      setError('Could not load questions. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🚀</span>
            <div>
              <h1>Antigravity Ideas</h1>
              <p className="tagline">Discuss the future of physics & antigravity</p>
            </div>
          </div>
          <span className="badge-live">Live Discussion</span>
        </div>
      </header>

      <main className="main">
        <AskQuestion onQuestionPosted={fetchQuestions} />

        <section className="questions-section">
          <h2 className="section-title">
            🧵 All Questions
            <span className="count-badge">{questions.length}</span>
          </h2>

          {loading && <p className="status-msg">Loading questions...</p>}
          {error && <p className="error-msg">{error}</p>}

          {!loading && !error && questions.length === 0 && (
            <div className="empty-state">
              <span>🌌</span>
              <p>No questions yet. Be the first to ask something!</p>
            </div>
          )}

          <div className="questions-list">
            {questions.map((q) => (
              <QuestionCard key={q._id} question={q} onRefresh={fetchQuestions} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Antigravity Ideas Board &copy; {new Date().getFullYear()} — Learn. Discuss. Innovate.</p>
      </footer>
    </div>
  );
}

export default App;
