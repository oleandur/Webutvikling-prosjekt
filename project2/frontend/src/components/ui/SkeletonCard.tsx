import "../../styles/global.css";
export default function SkeletonCard() {
  return (
    <li className="card skeleton">
      <span className="skeleton-img" />
      <span className="skeleton-line" />
      <span className="skeleton-line short" />
    </li>
  );
}
