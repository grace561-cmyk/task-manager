import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-hairline">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl text-ink">Ledger</span>
          <span className="stamp text-sage text-[0.6rem]">tasks</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-ink-soft font-mono">{user?.name}</span>
          <button onClick={logout} className="text-ink-soft hover:text-terracotta transition-colors">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
