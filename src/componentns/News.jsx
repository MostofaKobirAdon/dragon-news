import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import NewsCard from "./NewsCard";
import useNews from "../Hooks/useNews";

const News = () => {
  const { id } = useParams();
  const [cNews, setCNews] = useState([]);
  const { data, loading } = useNews();

  useEffect(() => {
    if (id == 0) {
      setCNews(data);
    } else if (id == 1) {
      const filteredData = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCNews(filteredData);
    } else {
      const filteredData = data.filter((news) => news.category_id == id);
      setCNews(filteredData);
    }
  }, [id, data]);

  return (
    <>
      {loading ? (
        <p>loading.......</p>
      ) : (
        <div>
          <h1 className="text-2xl font-bold">Dragon News home</h1>
          <div className="space-y-5">
            {cNews.map((news) => (
              <NewsCard key={news.id} data={news}></NewsCard>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default News;
