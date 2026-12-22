export default function Language({ name, likes, onLike }) {
  return (
    <li>
      {name}: {likes} likes
      <button onClick={onLike}>+1</button>
    </li>
  );
}
