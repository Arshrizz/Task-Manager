import React, { useState } from 'react';
import anime from 'animejs';

export default function TaskModal({ open, onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  if (!open) return null;

  function close() {
    const el = document.querySelector('.modal-card');
    anime({
      targets: el,
      scale: [1, 0.96],
      opacity: [1, 0],
      duration: 250,
      easing: 'easeInExpo',
      complete: onClose,
    });
  }

  function submit(e) {
    e.preventDefault();
    onCreate({
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    close();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={close}
      ></div>

      {/* Modal content */}
      <div
        className="modal-card bg-white rounded-xl p-6 w-full max-w-md relative z-60"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-3">Create New Task</h3>

        <form onSubmit={submit} className="space-y-3">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium">Task Title</label>
            <input
              className="input"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium">Description (Optional)</label>
            <textarea
              className="input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Priority + Due Date */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium">Priority</label>
              <select
                className="input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium">Due Date (Optional)</label>
              <input
                className="input"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={close}
              className="px-4 py-2 rounded-md border"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
