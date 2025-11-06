import React, { useState, useEffect, useRef } from 'react';
export default function ContactForm() {
  const [contact, setContact] = useState(() => JSON.parse(localStorage.getItem('contactForm')) || { name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [modalName, setModalName] = useState('');
  const [unsentHint, setUnsentHint] = useState(false);
  const emailTimer = useRef(null);
  const [emailHint, setEmailHint] = useState('');

  useEffect(() => {
    localStorage.setItem('contactForm', JSON.stringify(contact));
    setUnsentHint(Boolean(contact.name || contact.email || contact.message));
  }, [contact]);

  const validate = () => {
    const e = {};
    if (!contact.name) e.name = 'Name required';
    if (!contact.message) e.message = 'Message required';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(contact.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setContact(c => ({ ...c, [name]: value }));
    if (name === 'email') {
      setEmailHint('Checking...');
      if (emailTimer.current) clearTimeout(emailTimer.current);
      emailTimer.current = setTimeout(() => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setEmailHint(re.test(value) ? 'Looks good!' : 'Try a valid email');
      }, 400);
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    setModalName(contact.name);
    setShowModal(true);
    setContact({ name: '', email: '', message: '' });
    localStorage.removeItem('contactForm');
    setUnsentHint(false);
    setTimeout(() => setShowModal(false), 3000);
  };

  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <h2 className="font-semibold mb-2">Contact</h2>
      {unsentHint && <div className="text-xs text-yellow-600 mb-2">You have unsent data!</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={contact.name} onChange={handleChange} placeholder="Name" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        {errors.name && <div className="text-xs text-red-500">{errors.name}</div>}
        <input name="email" value={contact.email} onChange={handleChange} placeholder="Email" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <div className="text-xs text-gray-500">{emailHint}</div>
        {errors.email && <div className="text-xs text-red-500">{errors.email}</div>}
        <textarea name="message" value={contact.message} onChange={handleChange} rows="4" placeholder="Message" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        {errors.message && <div className="text-xs text-red-500">{errors.message}</div>}
        <button className="px-4 py-2 rounded bg-indigo-600 text-white hover:scale-105">Send</button>
      </form>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow animate-modal">
            <h3>Thank you, {modalName}!</h3>
            <p>Your message was sent.</p>
          </div>
        </div>
      )}

      <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded">
        <h3 className="font-medium">Live Preview</h3>
        <div className="mt-2 text-sm">
          👤 {contact.name || 'Nasrin'}<br />
          ✉️ {contact.email || 'nasrin@gmail.com'}<br />
          💬 {contact.message || 'Message preview...'}
        </div>
      </div>
    </section>
  )}