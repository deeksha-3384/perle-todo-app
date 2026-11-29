import { useState } from 'react';
import useMagnetic from '../hooks/useMagnetic';
import { PlusIcon } from './Icons';
import './TaskForm.css';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hint, setHint] = useState('');
  const buttonRef = useMagnetic(0.25);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setHint('Write something to gather first.');
      return;
    }

    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setTitle('');
      setHint('');
    } catch {
      // The server error is shown in the banner; keep the text so nothing is lost
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="task-form">
        <input
          className="task-form__input"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (hint) setHint('');
          }}
          placeholder="What would you like to gather today?"
          maxLength={200}
          aria-label="New task"
          disabled={submitting}
        />
        <button ref={buttonRef} className="task-form__btn" type="submit" disabled={submitting}>
          <PlusIcon />
          <span className="task-form__btn-text">{submitting ? 'Adding' : 'Add'}</span>
        </button>
      </div>
      {hint && (
        <p className="task-form__hint" role="alert">
          {hint}
        </p>
      )}
    </form>
  );
}