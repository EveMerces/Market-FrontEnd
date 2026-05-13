// Componente de Janela estilo Windows XP
export default function WinWindow({ title, icon = '🪟', children, className = '' }) {
  return (
    <div className={`win ${className}`}>
      <div className="win-title">
        <span className="win-title-icon">{icon}</span>
        <span className="win-title-text">MiniMkt – {title}</span>
      </div>

      {children}
    </div>
  );
}