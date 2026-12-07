export default function Card({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag
      className={`rounded-[1.75rem] border border-wine/10 bg-paper-2/60 p-6 backdrop-blur-sm sm:p-8 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
