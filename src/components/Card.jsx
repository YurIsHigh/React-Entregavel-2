import { Badge } from './Badge';

export function Card({ titulo, descricao, categoria, badgeVariant = 'info', children }) {
  return (
    <article className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4">
      <div className="space-y-2">
        {categoria && <Badge variant={badgeVariant}>{categoria}</Badge>}
        <h2 className="text-lg font-bold text-slate-900">{titulo}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{descricao}</p>
      </div>
      {children && <div className="pt-2 border-t border-slate-100">{children}</div>}
    </article>
  );
}