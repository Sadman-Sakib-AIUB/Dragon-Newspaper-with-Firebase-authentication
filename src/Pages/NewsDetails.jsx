import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import RightAside from '../Components/HomeLayout/RightAside';
import NewsDetailsCard from '../Components/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const { id } = useParams();
    const newsData = useLoaderData();
    // console.log(newsData);
    const [news, setNews]=useState({});

    useEffect(()=>{

        const detailedNews = newsData.find(news=>news.id == id);
        // console.log(detailedNews);
        setNews(detailedNews);


    },[newsData,id])

    return (
        <div>
            <header className='pb-5'>
                <Header></Header>
            </header>

            <main className='w-11/12 mx-auto grid grid-cols-12 space-x-3'>
                <section className=' col-span-9'>
                    <h2 className='font-bold text-xl pb-4'>News details</h2>
                    <NewsDetailsCard news={news}></NewsDetailsCard>
                </section>
                <aside className=' col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;