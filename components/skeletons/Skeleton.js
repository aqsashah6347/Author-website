export default function Skeleton({ className = "", style, rounded = "rounded-sm" }) {
  return <div className={`skeleton ${rounded} ${className}`} style={style} />;
}