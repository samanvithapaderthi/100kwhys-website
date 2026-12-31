import { useEffect, useState, type FormEvent } from "react";

const downloadUrl = "/downloads/Elliott-Wonder-Curiosity-Kit.pdf";
const previews = [
  ["cover", "Curiosity Kit cover"],
  ["archerfish", "Why do archerfish spit water?"],
  ["pizza", "Comparing the area of two pizzas"],
  ["raisins", "The dancing raisin race experiment"],
];

export default function FreeKit() {
  const [availability, setAvailability] = useState<{ ready: boolean; previews: boolean }>();
  const [sending, setSending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/free-kit", { signal: controller.signal })
      .then(response => response.json())
      .then(setAvailability)
      .catch(() => {
        if (!controller.signal.aborted) setAvailability({ ready: false, previews: false });
      });
    return () => controller.abort();
  }, []);

  async function signup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !availability?.ready) return;
    const fields = new FormData(event.currentTarget);
    if (fields.get("adultConsent") !== "on") return;
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/free-kit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fields.get("name"), email: fields.get("email"), adultConsent: true }),
      });
      if (!response.ok) throw new Error("Signup failed");
      setComplete(true);
    } catch {
      setError("We couldn’t complete your signup. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="free-kit" className="club-section section-pad" aria-labelledby="free-kit-heading">
      <span id="club" />
      <div className="container club-card free-kit-card">
        {availability?.previews && (
          <div className="kit-previews">
            {previews.map(([id, alt]) => <img key={id} src={`/assets/curiosity-kit/${id}.webp`} alt={alt} loading="lazy" />)}
          </div>
        )}
        <div className="club-copy">
          <div className="eyebrow">Free 35-page printable gift</div>
          <h2 id="free-kit-heading">Get the Free Elliott Wonder Curiosity Kit.</h2>
          <p>A full-color printable pack for curious kids, parents, homeschoolers, and classrooms.</p>
          <ul>
            <li>20 illustrated Whys about animals, space, the body, everyday mysteries, and math</li>
            <li>5 hands-on experiments using everyday household items</li>
            <li>A two-round family quiz and a printable Certificate of Curiosity</li>
          </ul>
          {complete ? (
            <div className="kit-status" role="status">
              <p>Your Curiosity Kit is ready. You can download it now.</p>
              <a className="button button-sun" href={downloadUrl}>Download the Curiosity Kit</a>
            </div>
          ) : availability?.ready ? (
            <form className="kit-signup" onSubmit={signup}>
              <label>First name (optional)<input name="name" autoComplete="given-name" maxLength={100} /></label>
              <label>Your email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label className="kit-consent">
                <input name="adultConsent" type="checkbox" required />
                <span>I am a parent, guardian, educator, or adult (18+) and agree to receive the free Curiosity Kit and occasional book updates from Elliott Wonder. Unsubscribe anytime.</span>
              </label>
              <button className="button button-sun" type="submit" disabled={sending}>{sending ? "Sending…" : "Send Me the Free Kit"}</button>
              {error && <p role="alert">{error}</p>}
            </form>
          ) : (
            <p className="kit-status" role="status">{availability ? "The free kit is coming soon." : "Checking kit availability…"}</p>
          )}
        </div>
      </div>
    </section>
  );
}
