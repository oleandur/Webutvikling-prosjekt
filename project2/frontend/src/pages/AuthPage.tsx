import { useSearchParams } from "react-router-dom";
import NavBar from "../components/links/NavBar";
import Footer from "../components/links/Footer";
import AuthForm from "../components/user/AuthForm";
import { useAuthForm, type Mode } from "../hooks/user/useAuthForm";
import "../styles/AuthPage.css";

export default function AuthPage() {
  const [search] = useSearchParams();
  const initialMode = (search.get("mode") as Mode) || "login";
  const { mode, switchMode, fields, submit, busy, formError, title } =
    useAuthForm(initialMode);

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

        <AuthForm
          mode={mode}
          title={title}
          busy={busy}
          formError={formError}
          fields={fields}
          onSubmit={submit}
          onSwitchMode={switchMode}
        />
      </main>
      <Footer />
    </>
  );
}
