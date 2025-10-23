import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../Components/NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const newsData = useLoaderData();
  // console.log(newsData);
  const [categoryNews, setCategoryNews] = useState([]);

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(newsData);
      //console.log(categoryNews);
      return;
    } else if (id == "1") {
      const filteredNews = newsData.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategoryNews(filteredNews);
    } else {
      const filteredNews = newsData.filter((news) => news.category_id == id);
      // console.log(filteredNews);

      setCategoryNews(filteredNews);
    }
  }, [newsData, id]);

  return <div>
    <h2 className=" font-bold">
        Total <span className=" text-secondary">{categoryNews.length}</span> News Found
    </h2>

    <div className=" grid grid-cols-1 gap-5">
        {
            categoryNews.map(news => <NewsCard news={news} key={news.id}></NewsCard>)
        }
    </div>
  </div>;
};

export default CategoryNews;
