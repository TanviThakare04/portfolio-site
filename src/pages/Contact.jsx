import { useState } from 'react';
import styles from './Contact.module.css';

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);
    e.target.reset();
  }

  return (
    <div className={styles.contact}>

      <h1>Contact Me</h1>

      <p className={styles.subtitle}>
        Have a question or want to work together?
        Feel free to contact me.
      </p>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        onChange={() => setSubmitted(false)}
      >

        <label>Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          required
        />

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Subject</label>

        <input
          type="text"
          placeholder="Enter subject"
          required
        />

        <label>Message</label>

        <textarea
          rows="5"
          placeholder="Write your message"
          required
        />

        <button type="submit">
          Send Message
        </button>

        {submitted && (
          <p className={styles.success}>
            Your message has been submitted successfully!
          </p>
        )}

      </form>

    </div>
  );
}

export default Contact;