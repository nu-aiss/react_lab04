import { useState } from "react";

function ArticleManager() {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  const addArticle = () => {
    setArticles([
      ...articles,
      { id: Date.now(), title, summary, display: false },
    ]);
    setTitle("");
    setSummary("");
  };

  return (
    <div>
      <h1>Articles</h1>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <input value={summary} onChange={(e) => setSummary(e.target.value)} />
      <button onClick={addArticle}>Add</button>

      <ul>
        {articles.map((a) => (
          <li key={a.id}>
            <a
              href={`#${a.id}`}
              onClick={(e) => {
                e.preventDefault();
                a.display = !a.display;
                setArticles([...articles]);
              }}
            >
              {a.title}
            </a>
            {a.display && <p>{a.summary}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArticleManager;