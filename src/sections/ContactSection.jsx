import { useState } from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function submit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || 'website visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:info@clt.or.tz?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact">
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Contact Us</div>
          <h2>Reach the Carbon Link Tanzania team.</h2>
        </div>
      </div>

      <div className="pad">
        <div className="wrap two-col">
          <div>
            <div className="eyebrow">Contact Information</div>
            <h3 style={{ fontSize: 20, margin: '12px 0 22px' }}>Get in touch directly</h3>
            <div className="contact-item"><MapPin size={19} /><div><strong>Address</strong><span>P.O. Box 2286, Iringa, Tanzania</span></div></div>
            <div className="contact-item"><Mail size={19} /><div><strong>Email</strong><span>info@clt.or.tz</span></div></div>
            <div className="contact-item"><Phone size={19} /><div><strong>Office</strong><span>+255 733 344 405</span></div></div>
            <div className="contact-item"><MessageCircle size={19} /><div><strong>WhatsApp</strong><span>0784 – 768149</span></div></div>
          </div>
          <div>
            <div className="eyebrow">Contact Form</div>
            <h3 style={{ fontSize: 20, margin: '12px 0 22px' }}>Send us a message</h3>
            <form onSubmit={submit}>
              <div className="form-field">
                <label>Full name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
              </div>
              <div className="form-field">
                <label>How can we help?</label>
                <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us a bit about your enquiry" required />
              </div>
              <button className="btn btn-primary" type="submit" style={{ textTransform: 'none' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
