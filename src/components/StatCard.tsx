type StatCardProps = {
  title: string;
  value: number | string;
  description: string;
  icon: string;
  iconColor: string;
};

function StatCard(props: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{props.title}</span>
        <span className={`stat-icon ${props.iconColor}`}>{props.icon}</span>
      </div>

      <h2>{props.value}</h2>

      <p className="stat-foot">{props.description}</p>
    </article>
  );
}

export default StatCard;
