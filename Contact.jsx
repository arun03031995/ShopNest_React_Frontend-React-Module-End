import { useState } from 'react';

const initial = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) errs.message = 'Message should be at least 10 characters.';
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm(initial);
    }
  };

  return (
    <section className="contact">
      <div>
        <h1>Get in touch</h1>
        <p className="muted">Questions about an order, returns, or anything else? We usually reply within a day.</p>
        <ul className="contact__info">
          <li><strong>Email</strong> support@shopsphere.example</li>
          <li><strong>Phone</strong> +91 98765 43210</li>
          <li><strong>Hours</strong> Mon–Sat, 9am–7pm IST</li>
        </ul>
      </div>

      <form className="form" onSubmit={submit} noValidate>
        {sent && <div className="success" role="status">Thanks! Your message has been sent.</div>}

        <label>
          Name
          <input className="input" name="name" value={form.name} onChange={update} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          Email
          <input className="input" type="email" name="email" value={form.email} onChange={update} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Message
          <textarea className="input" rows="5" name="message" value={form.message} onChange={update} />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </label>
        <button className="btn btn--large" type="submit">Send message</button>
      </form>
    </section>
  );
}
