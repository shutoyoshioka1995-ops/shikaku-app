import Link from 'next/link';

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path d="M10 3.5a.75.75 0 0 1 .75.75v5h5a.75.75 0 0 1 0 1.5h-5v5a.75.75 0 0 1-1.5 0v-5h-5a.75.75 0 0 1 0-1.5h5v-5A.75.75 0 0 1 10 3.5Z" />
    </svg>
  );
}

type Props = {
  href?: string;
  label?: string;
  variant?: 'default' | 'onNavy' | 'block';
};

export default function PostCta({
  href = '/experiences/new',
  label = '投稿する',
  variant = 'default',
}: Props) {
  const base =
    'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-extrabold shadow-sm transition hover:shadow-md';
  const styles = {
    default: `${base} bg-navy text-white hover:bg-navy-hover`,
    onNavy: `${base} bg-white text-navy hover:bg-navy-soft`,
    block: `${base} w-full min-h-12 bg-navy px-6 py-3 text-base text-white hover:bg-navy-hover sm:w-auto`,
  };

  return (
    <Link href={href} className={styles[variant]}>
      <PlusIcon />
      {label}
    </Link>
  );
}
