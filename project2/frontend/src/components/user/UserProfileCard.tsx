import "../../styles/UserPage.css";
type Props = {
  name: string;
  email: string;
  onShowReviews: () => void;
  showingReviews: boolean;
  onBack: () => void;
  onLogout: () => void;
  loggingOut: boolean;
};
export function UserProfileCard({
  name,
  email,
  onShowReviews,
  showingReviews,
  onBack,
  onLogout,
  loggingOut,
}: Props) {
  return (
    <section className="user_card" aria-labelledby="user-title">
      <header className="user_header">
        <span className="user_avatar" aria-hidden="true">
          <span className="user_avatarEmoji">👤</span>
        </span>
        <div className="user_identity">
          <h2 id="user-title" className="user_name">
            {name}
          </h2>
          <p className="user_email">{email}</p>
        </div>
      </header>
      <menu
        className="user_actions"
        type="toolbar"
        aria-label="Brukerhandlinger"
      >
        <li>
          <button
            className="knapp"
            onClick={onShowReviews}
            aria-pressed={showingReviews}
          >
            {showingReviews ? "Skjul mine omtaler" : "Vis mine omtaler" }
          </button>
        </li>
        <li>
          <button className="knapp sekundar" onClick={onBack}>
            ← Tilbake
          </button>
        </li>
        <li className="user_actionsRight">
          <button
            className="knapp fare"
            onClick={onLogout}
            disabled={loggingOut}
            aria-busy={loggingOut}
          >
            {loggingOut ? "Logger ut…" : "Logg ut"}
          </button>
        </li>
      </menu>
    </section>
  );
}
