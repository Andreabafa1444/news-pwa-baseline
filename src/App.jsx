import { useEffect, useState } from "react";

function App() {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    console.log("API KEY:", import.meta.env.VITE_NEWS_API_KEY);
  
    fetch(
      `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`
    )
      .then((response) => response.json())
      .then((data) => {
        setArticles(data.articles || []);
      });
  }, []);
  

  return (
    <div>
      <h1>News Baseline</h1>
      <ul>
        {articles.map((article, index) => (
          <li key={index}>{article.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
