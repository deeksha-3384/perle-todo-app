import { useEffect, useRef, useState } from 'react';
import { EditIcon, TrashIcon, CheckIcon, CloseIcon } from './Icons';
import './TaskItem.css';

const formatDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });

export default function TaskItem({ task, index, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [pop, setPop] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const handleToggle = async () => {
    setBusy(true);
    try {
      await onToggle(task._id);
      if (!task.completed) {
        setPop(true);
        setTimeout(() => setPop(false), 900);
      }
    } catch {
      // error banner is shown by the parent
    } finally {
      setBusy(false);
    }
  };

  const startEdit = () => {
    setDraft(task.title);
    setEditing(true);
  };

  const saveEdit = async () => {
    const trimmed = draft.trim();
    if (!trimmed || trimmed === task.title) {
      setEditing(false);
      return;
    }
    setSaving(true);
    try {
      await onEdit(task._id, trimmed);
      setEditing(false);
    } catch {
      // stay in edit mode so the text isn't lost
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setRemoving(true); // plays the dissolve animation
    await new Promise((resolve) => setTimeout(resolve, 450));
    try {
      await onDelete(task._id);
    } catch {
      setRemoving(false);
    }
  };

  const onEditKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') setEditing(false);
  };

  const classes = [
    'task',
    task.completed && 'is-complete',
    editing && 'is-editing',
    removing && 'task--removing',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={classes} style={{ '--i': Math.min(index, 8) }}>
      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
        className={`pearl ${task.completed ? 'is-complete' : ''} ${pop ? 'is-pop' : ''}`}
        onClick={handleToggle}
        disabled={busy || removing}
      >
        <span className="pearl__orb" />
      </button>

      <div className="task__body">
        {editing ? (
          <input
            ref={inputRef}
            className="task__edit"
            value={draft}
            maxLength={200}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onEditKeyDown}
            disabled={saving}
            aria-label="Edit task"
          />
        ) : (
          <>
            <p className="task__text">
              <span className="task__title">{task.title}</span>
            </p>
            <time className="task__meta" dateTime={task.createdAt}>
              {formatDate(task.createdAt)}
            </time>
          </>
        )}
      </div>

      <div className="task__actions">
        {editing ? (
          <>
            <button type="button" className="icon-btn" onClick={saveEdit} disabled={saving} aria-label="Save changes">
              <CheckIcon />
            </button>
            <button type="button" className="icon-btn" onClick={() => setEditing(false)} aria-label="Cancel editing">
              <CloseIcon />
            </button>
          </>
        ) : (
          <>
            <button type="button" className="icon-btn" onClick={startEdit} disabled={removing} aria-label="Edit task">
              <EditIcon />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              onClick={handleDelete}
              disabled={removing}
              aria-label="Delete task"
            >
              <TrashIcon />
            </button>
          </>
        )}
      </div>
    </li>
  );
}