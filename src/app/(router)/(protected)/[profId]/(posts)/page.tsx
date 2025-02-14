'use client'

import { axiosRequest } from '@/shared/utils/axiosRequest'
import { getToken } from '@/shared/utils/token';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const ForPosts = () => {
  const { profId } = useParams();
  const myId = getToken().sid;
  const idx = profId
  const [mypost, setMyPost] = useState()

  async function GetMyPosts() {
    if (myId == profId) {
      try {
        const { data } = await axiosRequest.get('Post/get-my-posts')
        setMyPost(data)
        return data
      } catch (error) {
        console.error(error);
      }
    }
    else {
      try {
        const { data } = await axiosRequest.get(`Post/get-posts?UserId=${idx}&PageNumber=1&PageSize=100`)
        setMyPost(data.data)
        return data.data
      } catch (error) {
        console.error(error);
      }
    }
  }
  const [arr, setArr] = useState<any[]>([])

  useEffect(() => {
    async function Fetch() {
      let data = await GetMyPosts()
      let arrs: any[] = []
      console.log(data)
      data.map((el: any) => {
        el.images.map((img: any) => {
          arrs.push(img)
        })
      })
      setArr(arrs)
    }
    Fetch()
  }, [])
  const [be, setBe] = useState<boolean>(false)
  return (
    <div>
      {mypost ? <div className='flex gap-[5px] flex-wrap justify-start'>
        {arr.map((el: any, index: any) => <div key={index} className={`md:h-[330px] md:w-[330px] h-[200px] w-[200px] border-2 flex hover:cursor-pointer justify-center items-center`}>
          <video src={`https://instagram-api.softclub.tj/images/${el}`} className='w-full h-full'></video>
        </div>)}
      </div> :
        <div className='text-center'><br /><br />
          <svg aria-label="Фото, которыми вы делитесь, будут показываться в вашем профиле." className="x1lliihq x1n2onr6 x5n08af m-auto my-[15px]" fill="currentColor" height="62" role="img" viewBox="0 0 96 96" width="62">
            <circle cx="48" cy="48" fill="none" r="47" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"></circle>
            <ellipse cx="48.002" cy="49.524" fill="none" rx="10.444" ry="10.476" stroke="currentColor" stroke-linejoin="round" stroke-width="2.095"></ellipse>
            <path d="M63.994 69A8.02 8.02 0 0 0 72 60.968V39.456a8.023 8.023 0 0 0-8.01-8.035h-1.749a4.953 4.953 0 0 1-4.591-3.242C56.61 25.696 54.859 25 52.469 25h-8.983c-2.39 0-4.141.695-5.181 3.178a4.954 4.954 0 0 1-4.592 3.242H32.01a8.024 8.024 0 0 0-8.012 8.035v21.512A8.02 8.02 0 0 0 32.007 69Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"></path>
          </svg>
          <h1 className='font-[900] text-[32px]'>Поделиться фото</h1>
          <p className='my-[15px]'>Фото, которыми вы делитесь, будут показываться в <br /> вашем профиле.</p>
          <p className='text-[#007bfc]'>Поделиться своим первым фото</p>
        </div>
      }
    </div>
  )
}

export default ForPosts