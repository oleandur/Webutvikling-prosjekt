import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { LOGIN, REGISTER, ME } from "../../graphql/auth";

export type Mode = "login" | "register";

export function useAuthForm(initialMode: Mode = "login") {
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
    if (meData?.me) navigate("/?resetFilters=1", { replace: true });
  }, [meData, navigate]);

  const busy = loggingIn || registering;
  const title = useMemo(
    () => (mode === "login" ? "Logg inn" : "Opprett bruker"),
    [mode]
  );

  async function submit(e?: React.FormEvent) {
    e?.preventDefault();
    setFormError(null);

    if (!email.includes("@")) return setFormError("Ugyldig e-postadresse.");
    if (!email.includes(".")) return setFormError("Ugyldig e-postadresse.");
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
      navigate("/?resetFilters=1", { replace: true });
    } catch (err: unknown) {
      let msg =
    typeof err === "string"
      ? err
      : err && typeof err === "object" && "message" in err
      ? String((err as { message?: unknown }).message)
      : "Ukjent feil";

      if (
          mode === "login" &&
          (msg.toLowerCase().includes("invalid") ||
            msg.toLowerCase().includes("feil") ||
            msg.toLowerCase().includes("incorrect") ||
            msg.toLowerCase().includes("not found"))
        ) {
          msg = "E-post eller passord er feil";
      }

      else if (
          mode === "register" &&
          (msg.toLowerCase().includes("invalid") ||
            msg.toLowerCase().includes("feil") ||
            msg.toLowerCase().includes("incorrect") ||
            msg.toLowerCase().includes("not found"))
        ) {
          msg = "Enten er E-posten ugylde eller så finnes den allerede";
      }

    setFormError(msg);
    }
  }

  function switchMode() {
    setMode((m) => (m === "login" ? "register" : "login"));
    setFormError(null);
  }

  return {
    mode,
    switchMode,
    fields: {
      email,
      setEmail,
      displayName,
      setDisplayName,
      password,
      setPassword,
      confirm,
      setConfirm,
    },
    submit,
    busy,
    formError,
    title,
  };
}
