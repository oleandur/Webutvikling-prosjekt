import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { LOGIN, REGISTER, ME } from "../graphql/auth";
import NavBar from "../components/NavBar";
import "../styles/AuthPage.css";
import Footer from "../components/Footer";

type Mode = "login" | "register";

export default function AuthPage() {
  const [search] = useSearchParams();
  const initialMode = (search.get("mode") as Mode) || "login";
  const [mode, setMode] = useState<Mode>(initialMode);

  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [formError, setFormError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { data: meData, refetch: refetchMe } = useQuery(ME);

  const [doLogin, { loading: loggingIn }] = useMutation(LOGIN);
  const [doRegister, { loading: registering }] = useMutation(REGISTER);

  useEffect(() => {
    if (meData?.me) navigate("/", { replace: true });
  }, [meData, navigate]);

  const busy = loggingIn || registering;

  const title = useMemo(
    () => (mode === "login" ? "Logg inn" : "Opprett bruker"),
    [mode]
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (!email.includes("@")) return setFormError("Ugyldig e-postadresse.");
    if (password.length < 8)
      return setFormError("Passord må være minst 8 tegn.");
    if (mode === "register" && password !== confirm)
      return setFormError("Passordene er ikke like.");

    try {
      if (mode === "login") {
        await doLogin({ variables: { email, password } });
      } else {
        await doRegister({
          variables: {
            input: { email, password, displayName: displayName || null },
          },
        });
      }
      await refetchMe();
      navigate("/", { replace: true });
    } catch (err: any) {
      setFormError(err?.message ?? "Noe gikk galt. Prøv igjen.");
    }
  }

  return (
    <>
      <NavBar />
      <main
        className="container_Auth"
        style={{ maxWidth: 560, marginTop: "2rem" }}
      >
        <header style={{ marginBottom: "1rem" }}>
          <h1 style={{ margin: 0 }}>{title}</h1>
          <p style={{ color: "#666", marginTop: ".5rem" }}>
            {mode === "login"
              ? "Velkommen tilbake! Logg inn for å lagre og finne turer."
              : "Lag en konto for å lagre favoritter og egne turer."}
          </p>
        </header>

        <form onSubmit={onSubmit} aria-describedby="form-help" noValidate>
          <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
            <legend className="sr-only_Auth">E-post</legend>
            <label htmlFor="email">E-post</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={busy}
            />
          </fieldset>

          {mode === "register" && (
            <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
              <legend className="sr-only_Auth">Visningsnavn</legend>
              <label htmlFor="displayName">
                Visningsnavn <span style={{ color: "#888" }}>(valgfritt)</span>
              </label>
              <input
                id="displayName"
                type="text"
                autoComplete="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={busy}
              />
            </fieldset>
          )}

          <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
            <legend className="sr-only_Auth">Passord</legend>
            <label htmlFor="password">Passord</label>
            <input
              id="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={busy}
            />
          </fieldset>

          {mode === "register" && (
            <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
              <legend className="sr-only_Auth">Gjenta passord</legend>
              <label htmlFor="confirm">Gjenta passord</label>
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                disabled={busy}
              />
            </fieldset>
          )}

          {formError && (
            <p role="alert" style={{ color: "#b00020", marginTop: "0.25rem" }}>
              {formError}
            </p>
          )}

          {/* Handlingsknapper uten <div> */}
          <menu
            type="toolbar"
            style={{
              display: "flex",
              gap: ".75rem",
              padding: 0,
              marginTop: "1rem",
              listStyle: "none",
            }}
          >
            <li>
              <button className="chip_Auth" type="submit" disabled={busy}>
                {busy ? "Sender..." : title}
              </button>
            </li>
            <li>
              <button
                className="chip_Auth"
                type="button"
                onClick={() => {
                  setMode((m) => (m === "login" ? "register" : "login"));
                  setFormError(null);
                }}
                disabled={busy}
                aria-label={
                  mode === "login"
                    ? "Bytt til registrering"
                    : "Bytt til innlogging"
                }
              >
                {mode === "login" ? "Opprett bruker" : "Har konto? Logg inn"}
              </button>
            </li>
            <li>
              <Link
                to="/"
                className="chip_Auth"
                aria-label="Avbryt og gå til forsiden"
              >
                Avbryt
              </Link>
            </li>
          </menu>

          <p id="form-help" style={{ color: "#666", marginTop: "0.75rem" }}>
            Passord lagres som sikker hash (ikke i klartekst).
          </p>
        </form>
      </main>
      <Footer />
    </>
  );
}
