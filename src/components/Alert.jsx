export function Alert({ type = 'success', title, message }) {
  const styles = {
    success: {
      container: 'bg-emerald-50 border-emerald-500 text-emerald-900',
      title: 'text-emerald-800',
      icon: '✓',
    },
    error: {
      container: 'bg-red-50 border-red-500 text-red-900',
      title: 'text-red-800',
      icon: '✕',
    },
    warning: {
      container: 'bg-amber-50 border-amber-500 text-amber-900',
      title: 'text-amber-800',
      icon: '!',
    },
  };

  const currentStyle = styles[type] || styles.success;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 p-4 rounded-lg border-l-4 ${currentStyle.container}`}
    >
      <span className="font-bold text-base leading-none mt-0.5">{currentStyle.icon}</span>
      <div className="flex flex-col gap-1">
        {title && <h4 className={`font-semibold text-sm ${currentStyle.title}`}>{title}</h4>}
        <p className="text-sm opacity-90">{message}</p>
      </div>
    </div>
  );
}