export default function Button({ children, href, fullWidth }) {
  return (
    <a
      href={href}
      className={`bg-button text-dark p-2 rounded-lg text-center flex justify-center ${fullWidth ? 'w-full' : 'w-fit'}`}
    >
      {children}
    </a>

  );
}