import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center gap-3'>
            <Link to={`/`}><img className='mt-8 cursor-pointer' src={logo} alt="logo" /></Link>
            <p className=' text-accent'>Journalism Without Fear or Favour</p>

            {/* <p>Sunday, November 27, 2025</p> */}
            <p>{format(new Date(), 'PPPP')}</p>
        </div>
    );
};

export default Header;