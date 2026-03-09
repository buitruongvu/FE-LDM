export default function InputTodo({ title, setTitle }) {
  return (
    <div>
      <input
        onChange={(event) => setTitle(event.target.value)}
        type="text"
        value={title}
      />
    </div>
  );
}
