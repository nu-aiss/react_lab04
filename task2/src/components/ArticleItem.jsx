import { useState } from "react";

function ArticleItem({ article, onClickRemove }) {
  const [isOpened, setIsOpened] = useState(false);

  const toggle = (e) => {
    e.preventDefault();
    setIsOpened(!isOpened);
  };

  return (
    <li>
      <a href={`#${article.id}`} onClick={toggle}>
        {article.title}
      </a>

      <button onClick={() => onClickRemove(article.id)}>×</button>

      {isOpened && <p>{article.summary}</p>}
    </li>
  );
}

export default ArticleItem;