import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {

    const{image_url,title,details,category_id }=news;
    return (
        <div>
            <div className='bg-base-200 shadow-md p-4'>
                <img className="w-full h-90 object-cover rounded-md mb-4" src={image_url} alt="news image" />
                <h2 className='text-3xl font-bold mb-3'>{title}</h2>
                <h3 className=' text-accent mb-3'>{details}</h3>
                <Link to={`/category/${category_id}`} className='btn btn-secondary'><FaArrowLeft></FaArrowLeft> All News in this Category</Link>
            </div>
        </div>
    );
};

export default NewsDetailsCard;