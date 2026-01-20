export default function NewsCardOffline({ article }) {
  return (
    <article style={{
      marginBottom: "15px",
      borderBottom: "1px solid #333",
      paddingBottom: "10px"
    }}>
      <p>{article.title}</p>
    </article>
  );
}
