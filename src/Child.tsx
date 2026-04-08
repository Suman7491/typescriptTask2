type Props = {
  name: string;
  email: string;
};

const Child = ({ name, email }: Props) => {
  return (
    <div className="profile-card">
      <div className="avatar">{name ? name.charAt(0).toUpperCase() : "?"}</div>

      <h3>{name || "Your Name"}</h3>
      <p>{email || "your@email.com"}</p>
    </div>
  );
};

export default Child;
