import ArticleCardFull from "./ArticleCardFull";
import ArticleCardLite from "./ArticleCardLite";
import ArticleCardText from "./ArticleCardText";

export default function NewsFeed({ articles, mode }) {
  return (
    <section style={{ marginTop: "20px" }}>
      {articles.map((article, index) => {
        if (mode === "Completo") {
          return <ArticleCardFull key={index} article={article} />;
        }

        if (mode === "Medio") {
          return <ArticleCardLite key={index} article={article} />;
        }

        return <ArticleCardText key={index} article={article} />;
      })}
    </section>
  );
}
