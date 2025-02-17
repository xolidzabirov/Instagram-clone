'use client'

import { axiosRequest } from '@/shared/utils/axiosRequest';
import { getToken } from '@/shared/utils/token';
import axios from 'axios';
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const Archive = () => {
    const myId = getToken().sid;
    const [stories, setStories] = useState([]);
    async function getMyStories() {
        try {
            const {data} = await axiosRequest.get('Story/get-my-stories')
            setStories(data.data.stories);
            console.log(data.data.stories);
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getMyStories();
    }, []);
    return (
        <div className='md:mx-[100px] mx-[10px] md:w-[1080px] w-[100%]'>
            <div>
                <Link className='flex items-center gap-[12px] text-[21px]' href={`/${myId}`}>
                    <svg aria-label="Назад" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="20" role="img" viewBox="0 0 24 24" width="20">
                        <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="2.909" x2="22.001" y1="12.004" y2="12.004"></line>
                        <polyline fill="none" points="9.276 4.726 2.001 12.004 9.276 19.274" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline>
                    </svg>
                    <p>Архивировать</p>
                </Link>
            </div>
            <div className='my-[20px] w-[100%] border-b-[1px]'>
                <p className='border-b-[1px] py-[15px] text-[17px] w-max flex m-auto items-center gap-[5px] border-white'>
                    <svg aria-label className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="12" role="img" viewBox="0 0 24 24" width="12">
                        <path d="M3.915 5.31q.337-.407.713-.779m-3.121 7.855Q1.5 12.194 1.5 12a10.505 10.505 0 0 1 .516-3.265m3.243 11.338a10.55 10.55 0 0 1-2.89-3.864m14.482 5.108a10.547 10.547 0 0 1-8.163.65M12.002 1.5a10.504 10.504 0 0 1 7.925 17.39" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                    </svg>
                    Истории 
                </p>
            </div>
            <span className='text-[grey] text-[13px]'>Истории из архива будут видны только вам, пока вы ими не поделитесь.</span><br /><br />
            <div>
                {stories && stories.map((el)=><div key={el.id} className='md:w-[26%] w-[45%] md:hover:w-[26.5%] md:hover:h-[505px] hover:cursor-pointer md:h-[500px] h-[200px] border-2 flex items-center'>
                    <img src={`https://instagram-api.softclub.tj/images/${el.fileName}`} alt="" />
                </div>)}
            </div>
        </div>
    )
}

export default Archive