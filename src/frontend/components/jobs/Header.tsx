const Header = () => {
  return (
    <header className="bg-white border-b border-[color:var(--border)]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-4">Company</h1>

        <p className="text-muted-foreground text-base">
          함께 성장할 동료를 찾고 있어요
        </p>
      </div>
    </header>
  );
};

export default Header;
