import '../../styles/global.css'
export default function SkeletonCard() {
  return (
    <li className="card skeleton">
      <div className="skeleton-img" />
      <div className="skeleton-line" />
      <div className="skeleton-line short" />
    </li>
  );
}