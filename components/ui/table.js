export function Table({ children, className = "" }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full caption-bottom text-sm ${className}`}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }) {
  return <thead className="[&_tr]:border-b [&_tr]:border-zinc-200 dark:[&_tr]:border-zinc-800">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="[&_tr:last-child]:border-0">{children}</tbody>;
}

export function TableRow({ children, className = "" }) {
  return <tr className={`border-b border-zinc-100 transition-colors dark:border-zinc-900 ${className}`}>{children}</tr>;
}

export function TableHead({ children, className = "" }) {
  return <th className={`h-11 px-4 text-left align-middle font-medium text-zinc-500 ${className}`}>{children}</th>;
}

export function TableCell({ children, className = "" }) {
  return <td className={`p-4 align-middle ${className}`}>{children}</td>;
}
