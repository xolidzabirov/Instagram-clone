'use client'

import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useRef, useState } from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/shared/ui/carousel"
import Like from './like'


const FollowingPost = () => {
     let [counterlike, setLike] = useState(like)
     let [counterLIke2,setCounterLike2]=useState(counter)
    
    let api = "https://instagram-api.softclub.tj/Post/get-posts"

    let [followingPosts, setFollowingPosts] = useState([])
    let [settingsModal, setSettingModal] = useState(false)



    // pause
    const videoRef = useRef<any>(null)
    const togglePlayPause = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
            } else {
                videoRef.current.pause();
            }
        }
    };

    // get posts
    async function getFollowingPosts() {
        try {
            let { data } = await axiosRequest.get(api)
            console.log(data.data)
            setFollowingPosts(data.data)
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getFollowingPosts()
    }, [])
    return (
        <div className='w-[430px] m-auto '>
            {
                followingPosts.map((e: any) => {
                    return <div key={e.userId} className='w-[500px] h-[550px] mb-[40px] mt-[90px] relative right-[50px] p-[10px_20px] '>
                        <div className="flex items-center justify-between w-[470px] ">
                            <div className="flex items-center justify-center gap-[10px] mb-[10px] ">
                                <img
                                    className="min-w-[38px] min-h-[38px] max-w-[38px] max-h-[38px] rounded-[50%] m-auto "
                                    src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}`
                                        :
                                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
                                    alt=""
                                />
                                <div className="">
                                    <p>{e.userName}</p>
                                    <p>{e.content}</p>
                                </div>
                            </div>
                            <svg onClick={() => setSettingModal(true)} aria-label="Дополнительно" className="x1lliihq x1n2onr6 x5n08af font-bold text-[20px] " fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                <title>Дополнительно</title>
                                <circle cx="12" cy="12" r="1.5"></circle><circle cx="6" cy="12" r="1.5"></circle><circle cx="18" cy="12" r="1.5"></circle>
                            </svg>
                        </div>
                        {/* <Carousel className="w-full max-w-xs">
                            <CarouselContent>
                                {Array.from({ length: e.images.length }).map((_, index) => (
                                    <CarouselItem key={index}> */}
                        <div className="p-1">
                            {
                                e.images[0].includes("mp4") ? <div className="bg-black w-[470px] h-[400px] relative left-[] rounded-[5px] ">
                                    <video className='w-full h-full ' onClick={togglePlayPause} ref={videoRef} loop src={`https://instagram-api.softclub.tj/images/${e.images[0]}`}></video>
                                </div>
                                    :
                                    <div className="bg-black w-[470px] h-[400px] relative left-[] rounded-[5px] ">
                                        <img className='w-full h-full m-auto ' src={`https://instagram-api.softclub.tj/images/${e.images[0]}`} alt="" />
                                    </div>
                            }
                        </div>
                        {/* </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious />
                            <CarouselNext />x
                        </Carousel> */}
                        <div className="flex items-center justify-between mt-[30px] w-[470px] ">
                            <div className="">
                                <div className="flex  gap-[12px] ">
                                    <Like setCounter={setCounterLike2(e.postLikeCount)} postId={e.postId} like={e.postLike} />
                                    <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0"><div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                        <svg aria-label="Комментировать" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                            <title>Комментировать</title>
                                            <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2">
                                            </path>
                                        </svg>
                                    </div>
                                    </div>
                                    <div className="x1i10hfl x1qjc9v5 xjbqb8w xjqpnuy xa49m3k xqeqjp1 x2hbi6w x13fuv20 xu3j5b3 x1q0q8m5 x26u7qi x972fbf xcfux6l x1qhh985 xm0m39n x9f619 x1ypdohk xdl72j9 x2lah0s xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x2lwn1j xeuugli x1n2onr6 x16tdsg8 x1hl2dhg xggy1nq x1ja2u2z x1t137rt x1o1ewxj x3x9cwd x1e5q0jg x13rtm0m x3nfvp2 x1q0g3np x87ps6o x1lku1pv x1a2a7pz x1mywscw x1y1aw1k x1sxyh0 xwib8y2 xurb0ha" role="button" tabindex="0">
                                        <svg aria-label="Поделиться" className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                            <title>Поделиться</title>
                                            <line fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" x1="22" x2="9.218" y1="3" y2="10.083">
                                            </line>
                                            <polygon fill="none" points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" stroke="currentColor" stroke-linejoin="round" stroke-width="2">
                                            </polygon>
                                        </svg>
                                        <div className="x1ey2m1c xds687c x17qophe xg01cxk x47corl x10l6tqk x13vifvy x1ebt8du x19991ni x1dhq9h x1o1ewxj x3x9cwd x1e5q0jg x13rtm0m" role="none" data-visualcompletion="ignore">
                                        </div>
                                    </div>
                                </div>
                                <p className='mt-[5px] '>{`${e.postLikeCount} likes`}</p>
                            </div>
                            <div className="">
                                <svg aria-label="Сохранить" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                    <title>Сохранить</title>
                                    <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                                    </polygon>
                                </svg>
                            </div>
                        </div>
                        <p className='w-[470px] h-[2px] bg-gray-300 mt-[60px] m-[35px_0px] '></p>
                    </div>
                })
            }
            {
                settingsModal && (<div className='w-[400px] m-auto bg-white shadow-[0px_0px_15px_10px_gray] border-collapse absolute bottom-[90%] rounded-[10px] p-[10px_0px] z-[100] '>
                    <p className='text-center font-semibold text-[red] cursor-pointer p-[0px_0px_10px_0px] '>Complain</p>
                    <hr />
                    <p className='text-center font-semibold text-[red] cursor-pointer p-[10px_0px_10px_0px] '>Cancel Following</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[8px_0px_3px_0px] '>Add to Favorites</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[8px_0px_3px_0px] '>Go to publication</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[8px_0px_3px_0px] '>Share...</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[8px_0px_3px_0px] '>Copy link</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[10px_0px_10px_0px] '>Embed on website</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[10px_0px_10px_0px] '>About the account</p>
                    <hr />
                    <p className='text-center font-semibold text-[black] cursor-pointer p-[8px_0px_3px_0px] ' onClick={() => setSettingModal(false)}>Cancel</p>
                </div>)
            }
        </div>
    )
}

export default FollowingPost
