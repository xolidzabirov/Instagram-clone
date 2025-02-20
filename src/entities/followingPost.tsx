'use client'

import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useRef, useState } from 'react'
import { Picker } from 'emoji-mart';
// import 'emoji-mart/css/emoji-mart.css';
// import {
//     Carousel,
//     CarouselContent,
//     CarouselItem,
//     CarouselNext,
//     CarouselPrevious,
// } from "@/shared/ui/carousel"
import Like from './like'
import Favorite from './favorite'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"


const FollowingPost = () => {
    // url api
    let api = "https://instagram-api.softclub.tj/Post/get-posts"
    let url = "https://instagram-api.softclub.tj"


    // states
    let [followingPosts, setFollowingPosts] = useState([])
    let [data, setData] = useState<any>([]);
    let [users, setUsers] = useState<any>([]);
    let [settingsModal, setSettingModal] = useState<boolean>(false)
    let [sound, setSound] = useState<boolean>(false)
    let [post, setPost] = useState<any>([]);
    let [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
    let [modal, setModal] = useState<boolean>(false);
    let [index, setIndex] = useState<number>(0)
    let [commentValue, setCommentValue] = useState<string>("");
    let [comments, setComments] = useState<any>([]);
    let [like, setLike] = useState<boolean>(false)
    let [likeCount, setLikeCount] = useState<number>(0)
    let [shareModal, setShareModal] = useState<boolean>(false)
    let [showEmojiPicker, setShowEmojiPicker] = useState(false);



    // pause
    const videoRef = useRef<any>(null)
    console.log(videoRef)
    const togglePlayPause = (postId: string) => {
        const video = videoRef.current;
        if (video) {
            if (video.paused) {
                video.play();
                setPlayingVideoId(postId);
                console.log(postId);
            } else {
                video.pause();
                setPlayingVideoId(postId);
            }
        }
    };

    const getMediaType = (file: string) => {
        if (!file) return "unknown";
        const ext = file.split(".").pop()?.toLowerCase() || "";
        if (["mp4", "webm", "ogg"].includes(ext)) return "video";
        if (["jpg", "jpeg", "png", "webp", "svg"].includes(ext)) return "image";
        return "unknown";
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


    // emoji
    const handleEmojiSelect = (emoji: any) => {
        setCommentValue(commentValue + emoji.native);
        setShowEmojiPicker(false)
    };


    // ago published
    const getTimeDifference = (datePublished: string) => {
        if (!datePublished) return "Unknown";

        const now = new Date();
        const publishedDate = new Date(datePublished);
        const diffInMs = now.getTime() - publishedDate.getTime();
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) {
            return "Today";
        } else if (diffInDays === 1) {
            return "Yesterday";
        } else {
            return `${diffInDays} days`;
        }
    };

    useEffect(() => {
        getFollowingPosts()
    }, [])
    return (
        <div className='w-[430px] m-auto mt-[10px] '>
            {
                followingPosts.map((e: any, index: any) => {
                    return <div key={e.userId} className='2xl:w-[500px] 2xl:h-[550px] md:w-[600px] lg:h-[550px] mb-[120px] mt-[25px] relative md:left-[10px] sm:left-[30px] xs:left-0 p-[10px_20px] '>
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
                                    <div className="flex items-center gap-[10px] ">
                                        <p>{e.userName}</p>
                                        <p className='font-semibold text-[20px] text-gray-500 relative bottom-[5px] '>.</p>
                                        <p className='text-gray-500 text-[16px] '>
                                            {
                                                getTimeDifference(e.datePublished)
                                            }
                                        </p>
                                        <p className='font-semibold text-[20px] text-gray-500 relative bottom-[5px] '>.</p>
                                        <p className='font-semibold text-[14px] text-blue-500 '>Follow</p>
                                    </div>
                                    <p className='text-[12px] relative bottom-[5px] '>Original audio</p>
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
                                e.images[0].endsWith(`${"mp4"}`) ? <div className="bg-black w-[470px] h-[400px] relative left-[] rounded-[5px] ">
                                    <video className='w-full h-full ' onClick={() => togglePlayPause(e.postId)} ref={videoRef}
                                        muted={!sound}
                                        loop src={`https://instagram-api.softclub.tj/images/${e.images[0]}`}></video>
                                    {sound ? (
                                        <div onClick={() => setSound(!sound)} className="x9f619 x78zum5 x14yjl9h xudhj91 x18nykt9 xww2gxu x1yztbdb xktsk01 x1y1aw1k x1sxyh0 xwib8y2 xurb0ha x1uhb9sk x1plvlek xryxfnj x1c4vz4f x2lah0s xdt5ytf xqjyukv x1qjc9v5 x1oa3qoh x1nhvcw1 x1wunsqr relative left-[428px] bottom-[45px] bg-[#262626] w-[28px] h-[28px] p-[8px_0px_0px_8px] rounded-[50%] z-[10] ">
                                            <svg aria-label="Аудио воспроизводится" className="x1lliihq x1n2onr6 x9bdzbf text-[25px] font-semibold text-[white] " fill="currentColor" height="12" role="img" viewBox="0 0 24 24" width="12">
                                                <title>Аудио воспроизводится</title>
                                                <path d="M16.636 7.028a1.5 1.5 0 1 0-2.395 1.807 5.365 5.365 0 0 1 1.103 3.17 5.378 5.378 0 0 1-1.105 3.176 1.5 1.5 0 1 0 2.395 1.806 8.396 8.396 0 0 0 1.71-4.981 8.39 8.39 0 0 0-1.708-4.978Zm3.73-2.332A1.5 1.5 0 1 0 18.04 6.59 8.823 8.823 0 0 1 20 12.007a8.798 8.798 0 0 1-1.96 5.415 1.5 1.5 0 0 0 2.326 1.894 11.672 11.672 0 0 0 2.635-7.31 11.682 11.682 0 0 0-2.635-7.31Zm-8.963-3.613a1.001 1.001 0 0 0-1.082.187L5.265 6H2a1 1 0 0 0-1 1v10.003a1 1 0 0 0 1 1h3.265l5.01 4.682.02.021a1 1 0 0 0 1.704-.814L12.005 2a1 1 0 0 0-.602-.917Z">
                                                </path>
                                            </svg>
                                        </div>
                                    ) : (
                                        <div onClick={() => setSound(!sound)} className="x9f619 x78zum5 x14yjl9h xudhj91 x18nykt9 xww2gxu x1yztbdb xktsk01 x1y1aw1k x1sxyh0 xwib8y2 xurb0ha x1uhb9sk x1plvlek xryxfnj x1c4vz4f x2lah0s xdt5ytf xqjyukv x1qjc9v5 x1oa3qoh x1nhvcw1 x1wunsqr relative left-[428px] bottom-[45px] bg-[#262626] w-[28px] h-[28px] p-[8px_0px_0px_8px] rounded-[50%] z-[10] ">
                                            <svg aria-label="Звук выключен" className="x1lliihq x1n2onr6 x9bdzbf text-[25px] font-semibold text-[white] text-center " fill="currentColor" height="12" role="img" viewBox="0 0 48 48" width="12">
                                                <title>Звук выключен</title>
                                                <path clip-rule="evenodd" d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z" fill-rule="evenodd">
                                                </path>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                    :
                                    <div className="bg-black w-[470px] h-[400px] relative left-[] rounded-[5px] ">
                                        <img className='w-full h-full m-auto ' src={e.images[0] ? `https://instagram-api.softclub.tj/images/${e.images[0]}` : "https://scoopempire.com/wp-content/uploads/2020/08/5a1bb2e84bd1d.jpg"} alt="" />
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
                                    <div onClick={() => {
                                        setModal(true);
                                        setPost(e);
                                        setLike(e.postLike);
                                        setLikeCount(e.postLikeCount);
                                        setComments(e.comments);
                                        setIndex(index);
                                    }} className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0"><div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                            <svg aria-label="Комментировать" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                                <title>Комментировать</title>
                                                <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2">
                                                </path>
                                            </svg>
                                        </div>
                                    </div>
                                    {
                                        modal && post && (
                                            <div className="fixed z-[10] inset-5 bg-gray-100 bg-opacity-500 flex justify-center items-center w-[820px] h-[530px] m-[20px_auto] rounded-[5px] ">
                                                <div className="flex justify-between w-full h-full ">
                                                    <button
                                                        onClick={() => setModal(false)}
                                                        className="relative block left-[1040px] bottom-[250px] text-2xl text-[40px] font-semibold">
                                                        <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0">
                                                            <div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                                                <svg aria-label="Close" className="x1lliihq x1n2onr6 x9bdzbf" fill="currentColor" height="18" role="img" viewBox="0 0 24 24" width="18">
                                                                    <title>Закрыть</title>
                                                                    <polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
                                                                    </polyline>
                                                                    <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354">
                                                                    </line>
                                                                </svg>
                                                            </div>
                                                        </div>
                                                    </button>
                                                    <div className="">
                                                        {
                                                            getMediaType(followingPosts[index].images[0]) === "video" && (
                                                                <div className="w-[400px] h-[430px] ">
                                                                    <video
                                                                        ref={videoRef}
                                                                        muted={!sound}
                                                                        loop
                                                                        className='w-full h-full '
                                                                        src={`${url}/images/${followingPosts[index].images[0]}`}>
                                                                    </video>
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
                                                                    )
                                                                    }
                                                                </div>
                                                            )
                                                        }
                                                        {
                                                            getMediaType(followingPosts[index].images[0]) === "image" && (
                                                                <div className="w-[400px] h-[430px] ">
                                                                    <img className='w-full h-full ' src={`${url}/images/${followingPosts[index].images[0]}`} alt="Image Home" />
                                                                </div>
                                                            )
                                                        }
                                                    </div>
                                                    <div className="">
                                                        <div className="flex  ">
                                                            <img className='w-[35px] h-[35px] rounded-[50%] ' src={e.userImage ? `${url}/images/${e.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                                                            <p>{e.userName}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    }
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
                        <p onClick={() => { setModal(true) }} className='text-gray-400 text-[16px] font-semibold '>View all comments ({e.commentCount})</p>
                        <form action="">
                            <div className="w-[470px] h-[50px] flex justify-between p-[5px]">
                                <input className='outline-none p-[10px_0px] w-[400px] h-[35px] '
                                    value={commentValue}
                                    onChange={(e) => setCommentValue(e.target.value)}
                                    placeholder='Add a comment...'
                                    type="text"
                                />
                                <button type='submit' className='flex items-center gap-[5px] '><p className='text-blue-600 font-semibold '>{commentValue.length >= 1 ? "Send" : ""}</p>
                                    <svg onClick={() => setShowEmojiPicker(!showEmojiPicker)} aria-label="Смайлик" className="x1lliihq x1n2onr6 x1roi4f4" fill="currentColor" height="13" role="img" viewBox="0 0 24 24" width="13">
                                        <title>Смайлик</title>
                                        <path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z">
                                        </path>
                                    </svg>
                                </button>
                            </div>
                        </form>
                        <p className='w-[470px] h-[2px] bg-gray-300 m-[8px_0px] '></p>
                    </div >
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
        </div >
    )
}

export default FollowingPost
