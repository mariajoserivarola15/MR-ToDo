export default function Task({ texto, hecha }) {
  return (
    <li
      style={{
        color: hecha ? 'green' : 'inherit',
        textDecoration: hecha ? 'line-through' : 'none',
      }}
    >
      {texto}
    </li>
  );
}
