import { CONTACT } from '../constants';

export default function Contact() {
  return (
    <footer className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div className="contact-body">
        <div className="contact-links">
          <a className="email" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a className="phone" href={`tel:${CONTACT.phoneNo.replaceAll(' ', '')}`}>{CONTACT.phoneNo}</a>
        </div>
        <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
