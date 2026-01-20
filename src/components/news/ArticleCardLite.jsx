export default function NewsCardMedium({ article }) {
  return (
    <article style={{
      display: "flex",
      gap: "12px",
      marginBottom: "20px",
      borderBottom: "1px solid #333",
      paddingBottom: "15px"
    }}>
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          style={{
            width: "90px",
            height: "90px",
            objectFit: "cover",
            borderRadius: "6px"
          }}
        />
      )}

      <h3>{article.title}</h3>
    </article>
  );
}
