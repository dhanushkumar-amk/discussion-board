import { useState } from 'react';
import { postComment, deleteQuestion, deleteComment } from '../api';

function QuestionCard({ question, onRefresh }) {
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setLoading(true);
    try {
      await postComment(question._id, comment);
      setComment('');
      onRefresh();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!window.confirm('Delete this question and all its comments?')) return;
    try {
      await deleteQuestion(question._id);
      onRefresh();
    } catch {
      alert('Failed to delete question.');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await deleteComment(question._id, commentId);
      onRefresh();
    } catch {
      alert('Failed to delete comment.');
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="card">
      <div className="card-header">
        <button className="toggle-btn" onClick={() => setOpen(!open)} aria-label="toggle">
          <span className="card-icon">💡</span>
          <span className="card-title">{question.title}</span>
        </button>
        <div className="card-meta">
          <span className="badge">{question.comments.length} reply{question.comments.length !== 1 ? 's' : ''}</span>
          <span className="card-date">{formatDate(question.createdAt)}</span>
          <button className="icon-btn delete-btn" onClick={handleDeleteQuestion} title="Delete question">
            🗑️
          </button>
          <span className="toggle-icon">{open ? '▲' : '▼'}</span>
        </div>
      </div>

      {open && (
        <div className="card-body">
          <div className="comments-list">
            {question.comments.length === 0 ? (
              <p className="no-comments">No replies yet. Share your thoughts!</p>
            ) : (
              question.comments.map((c) => (
                <div key={c._id} className="comment">
                  <span className="comment-icon">💬</span>
                  <div className="comment-content">
                    <p className="comment-text">{c.text}</p>
                    <span className="comment-date">{formatDate(c.createdAt)}</span>
                  </div>
                  <button
                    className="icon-btn delete-comment-btn"
                    onClick={() => handleDeleteComment(c._id)}
                    title="Delete comment"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Share your thoughts..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="comment-input"
              maxLength={300}
            />
            <button type="submit" className="btn-secondary" disabled={loading}>
              {loading ? '...' : 'Reply'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
