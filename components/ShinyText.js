const ShinyText = ({
  text,
  disabled = false,
  speed = 2,
  delay = 0,
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = 'left',
  color = '#b5b5b5',
  shineColor = '#ffffff',
  className = ''
}) => {
  const animationDirection = direction === 'left' ? 'reverse' : 'normal';
  const animationType = yoyo ? 'alternate' : 'infinite';

  return (
    <span
      className={`inline-block relative ${className}`}
      style={{
        color: color,
        backgroundImage: `linear-gradient(${spread}deg, ${color} 0%, ${shineColor} 50%, ${color} 100%)`,
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animationDuration: `${speed}s`,
        animationDelay: `${delay}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: animationType,
        animationDirection: animationDirection,
        animationName: disabled ? 'none' : 'shine',
        animationPlayState: pauseOnHover ? 'paused' : 'running'
      }}
    >
      <style jsx global>{`
        @keyframes shine {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
      {text}
    </span>
  );
};

export default ShinyText;