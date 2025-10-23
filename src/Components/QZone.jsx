import React from 'react';
import swimmingImg from '../assets/swimming.png';
import classroomImg from '../assets/class.png';
import playgrounImg from '../assets/playground.png'

const QZone = () => {
    return (
        <div className=' bg-base-200 p-3'>
            <h2 className=' font-bold mb-5'>Q-Zone</h2>
            <div className='flex flex-col justify-center'>
                <img src={swimmingImg} alt="" />
                <img src={classroomImg} alt="" />
                <img src={playgrounImg} alt="" />
            </div>
        </div>
    );
};

export default QZone;