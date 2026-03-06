import React, { useEffect, useState } from "react";
import Header from "../componentns/Header";
import RightAside from "../componentns/RightAside";
import { Link, useLoaderData, useParams } from "react-router";

const NewsDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [news, setNews] = useState({});

  useEffect(() => {
    const target = data.find((sNews) => sNews.id === id);
    setNews(target);
  }, [data, id]);

  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <main className="grid grid-cols-12 w-11/12 mx-auto gap-19">
        <div className="col-span-9 p-6 space-y-4">
          <img
            src={news.image_url}
            alt=""
            className="w-full h-[360px] object-cover"
          />
          <h1 className="text-2xl font-bold">{news.title}</h1>
          <p className="">{news.details}</p>
          <Link
            to={`/category/${news.category_id}`}
            className="btn bg-pink-500 "
          >
            To Category
          </Link>
        </div>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
