interface BadgeProps {
  text: string;
  className?: string;
}
const Badge = ({ text, className = "" }: BadgeProps) => {
  return <div className={`offer-badge ${className}`}>{text}</div>;
};

export default Badge;
