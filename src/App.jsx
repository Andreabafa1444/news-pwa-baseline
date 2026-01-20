import { useEffect, useState } from "react";
import ConnectivityBanner from "./components/ConnectivityBanner";
import NewsFeed from "./components/news/NewsFeed";
import { useNetworkStatus } from "./hooks/temp";

function App() {
  const [articles, setArticles] = useState([]);
  const { mode } = useNetworkStatus();

  useEffect(() => {
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
    )
      .then(res => res.json())
      .then(data => setArticles(data.articles || []));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <ConnectivityBanner />

      <h1>News Baseline</h1>

      <NewsFeed articles={articles} mode={mode} />
    </div>
  );
}

export default App;
