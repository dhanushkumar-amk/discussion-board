import { useState } from 'react';
import { postQuestion } from '../api';

function AskQuestion({ onQuestionPosted }) {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    setError('');
    try {
      await postQuestion(title);
      setTitle('');
      onQuestionPosted();
    } catch {
      setError('Failed to post question. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ask-box">
      <h2>💡 Ask a Question</h2>
      <form onSubmit={handleSubmit} className="ask-form">
        <input
          type="text"
          placeholder="e.g. Can magnetic levitation replace gravity?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="ask-input"
          maxLength={200}
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

export default AskQuestion;
