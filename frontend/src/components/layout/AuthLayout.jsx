import Droplet from '../ui/Droplet';
import Logo from '../brand/Logo';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-bone">
      <aside className="relative hidden w-1/2 overflow-hidden bg-sage-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Droplet variant="soft" className="absolute -left-16 -top-16 h-72 w-60 text-bone-100" />
        <Droplet variant="soft" className="absolute bottom-0 right-0 h-96 w-80 text-rose-300" />
        <Logo className="relative z-10 [&_span]:text-bone-100" />
        <p className="relative z-10 max-w-sm font-display text-3xl leading-snug text-bone-100">
          Skincare guidance that actually knows your skin.
        </p>
      </aside>

      <main className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <div className="rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-8 shadow-none">
            <h1 className="font-display text-2xl text-sage-900">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-sage-600">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </main>
    </div>
  );
}
