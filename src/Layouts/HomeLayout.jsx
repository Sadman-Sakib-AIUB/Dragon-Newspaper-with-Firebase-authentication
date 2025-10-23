import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/HomeLayout/LeftAside';
import RightAside from '../Components/HomeLayout/RightAside';
import LoadingPage from '../Pages/LoadingPage';

const HomeLayout = () => {

    const {state} = useNavigation();
    return (
        <div>
            <header>
                <Header></Header>
                <section className=' w-11/12 mx-auto my-3'>
                    <LatestNews></LatestNews>
                </section>
                <nav className=' w-11/12 mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className=' w-11/12 mx-auto my-3 grid grid-cols-12 space-x-3'>
                <aside className='left-nav col-span-3 h-fit sticky top-0'>
                    <LeftAside></LeftAside>
                </aside>
                <section className='main col-span-6'>
                    {state =='loading'? <LoadingPage></LoadingPage> :<Outlet></Outlet> }
                </section>
                <aside className='right-nav col-span-3 h-fit sticky top-0'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;