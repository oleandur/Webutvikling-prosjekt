import "../../styles/AuthPage.css";
import { type Mode } from "../../hooks/user/useAuthForm";
import { NavLink } from "react-router-dom";

type Props = {
  mode: Mode;
  title: string;
  busy: boolean;
  formError: string | null;
  fields: {
    email: string;
    setEmail: (v: string) => void;
    displayName: string;
    setDisplayName: (v: string) => void;
    password: string;
    setPassword: (v: string) => void;
    confirm: string;
    setConfirm: (v: string) => void;
  };
  onSubmit: (e: React.FormEvent) => void;
  onSwitchMode: () => void;
};
export default function AuthForm({
  mode,
  title,
  busy,
  formError,
  fields,
  onSubmit,
  onSwitchMode,
}: Props) {
  return (
    <form onSubmit={onSubmit} aria-describedby="form-help" noValidate>
      <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
        <label htmlFor="email">E-post</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={fields.email}
          onChange={(e) => fields.setEmail(e.target.value)}
          disabled={busy}
        />
      </fieldset>

      {mode === "register" && (
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
          <label htmlFor="displayName">
            Visningsnavn <span style={{ color: "#888" }}>(valgfritt)</span>
          </label>
          <input
            id="displayName"
            type="text"
            autoComplete="name"
            value={fields.displayName}
            onChange={(e) => fields.setDisplayName(e.target.value)}
            disabled={busy}
          />
        </fieldset>
      )}

      <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
        <label htmlFor="password">Passord</label>
        <input
          id="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          minLength={8}
          value={fields.password}
          onChange={(e) => fields.setPassword(e.target.value)}
          disabled={busy}
        />
      </fieldset>

      {mode === "register" && (
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 1rem" }}>
          <label htmlFor="confirm">Gjenta passord</label>
          <input
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={fields.confirm}
            onChange={(e) => fields.setConfirm(e.target.value)}
            disabled={busy}
          />
        </fieldset>
      )}

      {formError && (
        <p role="alert" style={{ color: "#b00020", marginTop: "0.25rem" }}>
          {formError}
        </p>
      )}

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
            onClick={onSwitchMode}
            disabled={busy}
            aria-label={
              mode === "login" ? "Bytt til registrering" : "Bytt til innlogging"
            }
          >
            {mode === "login" ? "Opprett bruker" : "Har konto? Logg inn"}
          </button>
        </li>
        <li>
          <NavLink
            to="/"
            className="chip_Auth"
            aria-label="Avbryt og gå til forsiden"
          >
            Avbryt
          </NavLink>
        </li>
      </menu>

      <p id="form-help" style={{ color: "#666", marginTop: "0.75rem" }}>
        Passord lagres som sikker hash (ikke i klartekst).
      </p>
    </form>
  );
}
