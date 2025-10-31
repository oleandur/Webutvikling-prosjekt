import "../styles/Footer.css";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="app-footer container" aria-label="Bunnmeny">
            <button className="scroll-top-btn" onClick={() => window.scrollTo({top:0, behavior: "smooth"})}>Til toppen</button>
            <section>
                <h3>Om siden</h3>
                <p>
                    Finn din neste tur her!<br/>
                    Utforsk turer av ulike slag i hele Norge. Søk etter stedsnavn
                    eller bruk vår filtrering for en flott visning av turer i hele Norge.
                </p>
            </section>
            <section>
                <h3>Andre lenker</h3>
                <ul className="footer-links">
                    <li>
                        <a className="footer-link" href="/project2">Forside</a>
                    </li>
                    <li>
                        <a className="footer-link" href="/project2/favoritter">Se Favoritter</a>
                    </li>
                    <li>
                        <a className="footer-link" href="/project2/om">Om siden</a>
                    </li>
                    <li>
                        <a className="footer-link" href="/project2/liste">Se turer</a>
                    </li>
                    <li>
                        <a className="footer-link" href="/project2/auth">Logg inn</a>
                    </li>
                </ul>
            </section>
            <section className="footer-bottom" aria-label="Opphavsrett">
                <small>
                    <time dateTime={String(year)}>{year}</time> Ut på tur!
                </small>
            </section>
        </footer>
    );
}