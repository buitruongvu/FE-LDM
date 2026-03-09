export default function UserCard(props) {
  console.log(props);

  const { name, age } = props;
  return (
    <div style={{ border: "2px solid", padding: "20px", borderRadius: "10px" }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}
