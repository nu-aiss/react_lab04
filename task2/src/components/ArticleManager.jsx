import { useState } from "react";
import AddArticle from "./AddArticle";
import ArticleList from "./ArticleList";

function ArticleManager() {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");

  const addArticle = () => {
    if (!title || !summary) return;

    setArticles([
      ...articles,
      {
        id: Date.now(),
        title,
        summary,
      },
    ]);

    setTitle("");
    setSummary("");
  };

  const removeArticle = (id) => {
    setArticles(articles.filter((article) => article.id !== id));
  };

  return (
    <div>
      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary={(e) => setSummary(e.target.value)}
        onClickAdd={addArticle}
      />

      <ArticleList
        articles={articles}
        onClickRemove={removeArticle}
      />
    </div>
  );
}

export default ArticleManager;