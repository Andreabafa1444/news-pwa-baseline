export default function NewsCardComplete({ article }) {
  return (
    <article style={{
      marginBottom: "30px",
      borderBottom: "1px solid #333",
      paddingBottom: "20px"
    }}>
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          style={{
            width: "100%",
            maxHeight: "320px",
            objectFit: "cover",
            borderRadius: "8px"
          }}
        />
      )}

      <h2 style={{ marginTop: "12px" }}>{article.title}</h2>

      <p style={{ color: "#ccc" }}>{article.description}</p>

      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        style={{ color: "#4cafef" }}
      >
        Leer artículo completo →
      </a>
    </article>
  );
}
