import clsx from "clsx";

// Botón o link con la misma forma. Si recibe href es un <a>.
const Button = ({ title, href, leftIcon, rightIcon, containerClass, ...props }) => {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={clsx(
        "group relative z-10 inline-flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-[translate,scale,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        containerClass
      )}
      {...props}
    >
      {leftIcon}
      <span>{title}</span>
      {rightIcon}
    </Tag>
  );
};

export default Button;
