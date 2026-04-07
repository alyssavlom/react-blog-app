function ContactPage() {
  return (
    <div className="contact-container" style={{flex: 1}}>
      <h3>Contact Me</h3>
      <form className="contact-form">
        <input placeholder="Your Name" /><br/>
        <input placeholder="Your Email" /><br/>
        <textarea placeholder="Your Message" /><br/>
        <button>Send</button>
      </form>
    </div>
  );
}

export default ContactPage