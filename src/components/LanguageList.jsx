import Language from './Language';

export default function LanguageList({ languages, onLike, onReset }) {
  return (
    <section>
      <h2>Languages and likes</h2>
      <button onClick={onReset}>Reiniciar</button>
      <ul>
        {languages.map((language) => (
          <Language
            key={language.id}
            name={language.name}
            likes={language.likes}
            onLike={() => onLike(language.id)}
          />
        ))}
      </ul>
    </section>
  );
}
