function UserProfile({ name, age, email, avatar }) {
  return (
    <div className="component-card">
      <h2>2. User Profile (Props)</h2>
      <div className="profile">
        <img src={avatar} alt={name} className="avatar" />
        <div>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Age:</strong> {age}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;