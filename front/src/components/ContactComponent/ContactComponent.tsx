
import { useState, type FormEvent } from "react";
import "./ContactComponent.css";

function ContactComponent() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mqpbgndq", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">

      <h2 className="section-title">Contacto</h2>

      <div className="section-line"></div>

      <div className="contact-container">

        <div className="contact-form-container">

          <h3>Pongámonos en contacto</h3>

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Nombre"
              required
              maxLength={100}
            />

            <input
              type="email"
              name="_replyto"
              placeholder="Email"
              required
              maxLength={254}
            />

            <textarea
              name="message"
              placeholder="Mensaje"
              required
              maxLength={5000}
              rows={5}
            />

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Enviando..." : "Enviar mensaje"}
            </button>

            {status === "success" && (
              <p className="contact-success" role="status">
                ¡Mensaje enviado correctamente! Gracias por contactarme.
              </p>
            )}

            {status === "error" && (
              <p className="contact-error" role="alert">
                No se pudo enviar el mensaje. Intentá nuevamente.
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
}

export default ContactComponent;
