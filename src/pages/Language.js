function Language() {
  const languages = ["English", "Hindi", "Telugu", "Tamil"];

  return (
    <div>
      <h2>Select Language</h2>

      {languages.map((lang, index) => (
        <button key={index}>{lang}</button>
      ))}
    </div>
  );
}

export default Language;