// The reusable liquid-glass box: same wrapper/effect/tint/shine markup and
// CSS everywhere it's used, but the content is now passed in via props
// instead of being hardcoded, so each spot that uses it (a status card, an
// intro blurb, a menu, etc.) can show its own content.
//
// NOTE: this relies on the SVG filter with id="glass-distortion" declared by
// <GlassDistortionFilter />. Render that once per page (Landing.js already
// does) rather than duplicating it here — an SVG filter id must be unique
// per page for the browser to resolve `filter: url(#glass-distortion)`.
export default function LiquidGlassBox({
  className = "",
  statusLabel,
  statusActive = true,
  title,
  description,
  children,
}) {
  return (
    <div className={`liquidGlass-wrapper ${className}`}>
      <div className="liquidGlass-effect"></div>
      <div className="liquidGlass-tint"></div>
      <div className="liquidGlass-shine"></div>
      <div className="liquidGlass-text">
        {children ? (
          children
        ) : (
          <div className="glassbox-status">
            {statusLabel && (
              <div className="glassbox-status-row">
                <span
                  className={`glassbox-dot ${statusActive ? "is-active" : ""}`}
                />
                <span className="glassbox-status-label">{statusLabel}</span>
              </div>
            )}
            {title && <div className="glassbox-title">{title}</div>}
            {description && (
              <div className="glassbox-desc">{description}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}