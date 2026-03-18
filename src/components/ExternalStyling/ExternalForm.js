import React, { useState } from 'react';
import './ExternalForm.css';

export function ExternalForm() {
  const [form, setForm] = useState({ name: '', email: '', role: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="ext-form-wrap">
      <h3 className="ext-form-title">Styled Form — External CSS</h3>
      <p className="ext-form-desc">Every element below uses classes from <code>ExternalForm.css</code> — including :focus, :valid, :invalid states.</p>

      {submitted && (
        <div className="ext-form-success">
          ✅ Form submitted! All styles via external CSS.
        </div>
      )}

      <form className="ext-form" onSubmit={handleSubmit}>
        <div className="ext-form__row">
          <div className="ext-form__group">
            <label className="ext-form__label" htmlFor="name">Full Name</label>
            <input
              id="name"
              className="ext-form__input"
              type="text"
              placeholder="Alex Rivers"
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              required
            />
          </div>
          <div className="ext-form__group">
            <label className="ext-form__label" htmlFor="email">Email Address</label>
            <input
              id="email"
              className="ext-form__input"
              type="email"
              placeholder="alex@example.com"
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              required
            />
          </div>
        </div>

        <div className="ext-form__group">
          <label className="ext-form__label" htmlFor="role">Role</label>
          <select
            id="role"
            className="ext-form__input ext-form__select"
            value={form.role}
            onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
          >
            <option value="">Select a role…</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full-Stack Developer</option>
            <option>Designer</option>
          </select>
        </div>

        <div className="ext-form__group">
          <label className="ext-form__label" htmlFor="message">Message</label>
          <textarea
            id="message"
            className="ext-form__input ext-form__textarea"
            placeholder="Tell us about your project…"
            rows={4}
            value={form.message}
            onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
          />
        </div>

        <div className="ext-form__actions">
          <button type="button" className="ext-form__btn ext-form__btn--ghost" onClick={() => setForm({ name:'', email:'', role:'', message:'' })}>
            Reset
          </button>
          <button type="submit" className="ext-form__btn ext-form__btn--primary">
            Submit Form →
          </button>
        </div>
      </form>
    </div>
  );
}

export function ExternalTabs({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'components', label: 'Components' },
    { id: 'form',       label: 'Form Demo' },
    { id: 'patterns',  label: 'Patterns' },
  ];

  return (
    <div className="ext-tabs">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`ext-tab ${activeTab === t.id ? 'ext-tab--active' : ''}`}
          onClick={() => onTabChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export default ExternalForm;
