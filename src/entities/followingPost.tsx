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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/shared/ui/alert-dialog"
import Like from './like'
import Favorite from './favorite'


const FollowingPost = () => {


    let api = "https://instagram-api.softclub.tj/Post/get-posts"

    let [followingPosts, setFollowingPosts] = useState([])
    let [settingsModal, setSettingModal] = useState<boolean>(false)
    let [sound, setSound] = useState<boolean>(false)
    let [playingVideoId, setPlayingVideoId] = useState<string | null>(null)



    // pause
    const videoRef = useRef<any>(null)
    const togglePlayPause = () => {
        const video = videoRef.current
        if (video) {
            if (video.paused) {
                video.play();
                setPlayingVideoId(null)
            } else {
                video.pause();
                setPlayingVideoId(null)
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
                                    <video className='w-full h-full ' onClick={() => togglePlayPause()} ref={videoRef}
                                        // muted={!sound}
                                        loop src={`https://instagram-api.softclub.tj/images/${e.images[0]}`}></video>
                                    {sound ? (
                                        <svg
                                            onClick={() => setSound(false)}
                                            aria-label="Аудио воспроизводится"
                                            className="x1lliihq x1n2onr6 x9bdzbf absolute left-[480px] top-[550px] cursor-pointer"
                                            fill="white"
                                            height="12"
                                            role="img"
                                            viewBox="0 0 24 24"
                                            width="12"
                                        >
                                            <title>Аудио воспроизводится</title>
                                            <path d="M16.636 7.028a1.5 1.5 0 1 0-2.395 1.807 5.365 5.365 0 0 1 1.103 3.17 5.378 5.378 0 0 1-1.105 3.176 1.5 1.5 0 1 0 2.395 1.806 8.396 8.396 0 0 0 1.71-4.981 8.39 8.39 0 0 0-1.708-4.978Zm3.73-2.332A1.5 1.5 0 1 0 18.04 6.59 8.823 8.823 0 0 1 20 12.007a8.798 8.798 0 0 1-1.96 5.415 1.5 1.5 0 0 0 2.326 1.894 11.672 11.672 0 0 0 2.635-7.31 11.682 11.682 0 0 0-2.635-7.31Zm-8.963-3.613a1.001 1.001 0 0 0-1.082.187L5.265 6H2a1 1 0 0 0-1 1v10.003a1 1 0 0 0 1 1h3.265l5.01 4.682.02.021a1 1 0 0 0 1.704-.814L12.005 2a1 1 0 0 0-.602-.917Z"></path>
                                        </svg>
                                    ) : (
                                        <svg
                                            onClick={() => setSound(true)}
                                            aria-label="Звук выключен"
                                            className="x1lliihq x1n2onr6 x9bdzbf absolute left-[480px] top-[550px] cursor-pointer"
                                            fill="white"
                                            height="12"
                                            role="img"
                                            viewBox="0 0 48 48"
                                            width="12"
                                        >
                                            <title>Звук выключен</title>
                                            <path
                                                clip-rule="evenodd"
                                                d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                                                fill-rule="evenodd"
                                            ></path>
                                        </svg>
                                    )}
                                    {/* {sound ? (
                                        <svg
                                            onClick={() => setSound(false)}
                                            aria-label="Аудио воспроизводится"
                                            className="x1lliihq x1n2onr6 x9bdzbf relative left-[220px] bottom-[35px] cursor-pointer "
                                            fill="currentColor"
                                            height="12"
                                            role="img"
                                            viewBox="0 0 24 24"
                                            width="12"
                                        >
                                            <title>Аудио воспроизводится</title>
                                            <path d="M16.636 7.028a1.5 1.5 0 1 0-2.395 1.807 5.365 5.365 0 0 1 1.103 3.17 5.378 5.378 0 0 1-1.105 3.176 1.5 1.5 0 1 0 2.395 1.806 8.396 8.396 0 0 0 1.71-4.981 8.39 8.39 0 0 0-1.708-4.978Zm3.73-2.332A1.5 1.5 0 1 0 18.04 6.59 8.823 8.823 0 0 1 20 12.007a8.798 8.798 0 0 1-1.96 5.415 1.5 1.5 0 0 0 2.326 1.894 11.672 11.672 0 0 0 2.635-7.31 11.682 11.682 0 0 0-2.635-7.31Zm-8.963-3.613a1.001 1.001 0 0 0-1.082.187L5.265 6H2a1 1 0 0 0-1 1v10.003a1 1 0 0 0 1 1h3.265l5.01 4.682.02.021a1 1 0 0 0 1.704-.814L12.005 2a1 1 0 0 0-.602-.917Z"></path>
                                        </svg>
                                    ) : (
                                        <svg
                                            onClick={() => setSound(true)}
                                            aria-label="Звук выключен"
                                            className="x1lliihq x1n2onr6 x9bdzbf relative left-[440px] bottom-[35px] cursor-pointer "
                                            fill="currentColor"
                                            height="12"
                                            role="img"
                                            viewBox="0 0 48 48"
                                            width="12"
                                        >
                                            <title>Звук выключен</title>
                                            <path
                                                clip-rule="evenodd"
                                                d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                                                fill-rule="evenodd"
                                            ></path>
                                        </svg>
                                    )} */}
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
                        <div className="flex justify-between mt-[30px] w-[470px] ">
                            <div className="">
                                <div className="flex ">
                                    <Like postLikeCount={e.postLikeCount} postLike={e.postLike} postId={e.postId} />
                                    <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0"><div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                        <svg aria-label="Комментировать" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                            <title>Комментировать</title>
                                            <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2">
                                            </path>
                                        </svg>
                                    </div>
                                    </div>
                                    <div className="x1i10hfl x1qjc9v5 xjbqb8w xjqpnuy xa49m3k xqeqjp1 x2hbi6w x13fuv20 xu3j5b3 x1q0q8m5 x26u7qi x972fbf xcfux6l x1qhh985 xm0m39n x9f619 x1ypdohk xdl72j9 x2lah0s xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x2lwn1j xeuugli x1n2onr6 x16tdsg8 x1hl2dhg xggy1nq x1ja2u2z x1t137rt x1o1ewxj x3x9cwd x1e5q0jg x13rtm0m x3nfvp2 x1q0g3np x87ps6o x1lku1pv x1a2a7pz x1mywscw x1y1aw1k x1sxyh0 xwib8y2 xurb0ha relative left-[18px] " role="button" tabindex="0">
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
                            </div>
                            <div className="">
                                <Favorite postFavorite={e.postFavorite} postId={e.postId} />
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
