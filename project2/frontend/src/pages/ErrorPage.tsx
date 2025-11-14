/* import { isRouteErrorResponse, useRouteError, Link } from "react-router-dom";
import Footer from "../components/common/Footer";

type Props = { statusCode?: number };

export default function ErrorPage({ statusCode }: Props) {
  const err = useRouteError();

  let title = "Noe gikk galt";
  let message = "Uventet feil. Prøv å laste siden på nytt.";
  let code = statusCode ?? 500;

  if (isRouteErrorResponse(err)) {
    code = err.status;
    title = err.statusText || title;
    message = (err.data as string) || message;
  } else if (err instanceof Error) {
    message = err.message;
  }

  return (
    <>
      <main
        id="main"
        className="container"
        role="main"
        aria-labelledby="feil-tittel"
      >
        <header>
          <h1 id="feil-tittel">{title}</h1>
          <p>
            <strong>Kode:</strong> {code}
          </p>
        </header>

        <section aria-labelledby="detaljer">
          <h2 id="detaljer">Detaljer</h2>
          <pre aria-live="polite" style={{ whiteSpace: "pre-wrap" }}>
            {String(message)}
          </pre>
        </section>

        <nav aria-label="Feilnavigasjon">
          <ul className="knapperad">
            <li>
              <button className="knapp" onClick={() => location.reload()}>
                Last på nytt
              </button>
            </li>
            <li>
              <Link className="knapp sekundar" to="/">
                Gå til forsiden
              </Link>
            </li>
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
 */

import LostDog404 from "../components/common/Game";

export default function ErrorPage() {
  return <LostDog404 />;
}
