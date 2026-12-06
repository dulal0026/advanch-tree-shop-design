interface FloatingCartButtonProps {
  cartCount: number;
  onClick: () => void;
}

export default function FloatingCartButton({
  cartCount,
  onClick,
}: FloatingCartButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open shopping cart, ${cartCount} items`}
      className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-green-700 text-2xl text-white shadow-xl hover:bg-green-800 active:scale-95"
    >
      🛒

      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 min-w-6 rounded-full bg-red-600 px-1 text-center text-xs font-bold leading-6 text-white">
          {cartCount}
        </span>
      )}

    </button>
  );
}