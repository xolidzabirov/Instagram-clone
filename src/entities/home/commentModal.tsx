"use client"

import { axiosRequest } from '@/shared/utils/axiosRequest';
import React, { useEffect, useRef, useState } from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/shared/ui/dropdown-menu"



const emojiCategories = [
    {
        title: "Популярные",
        emojis: ["😂", "😮", "😍", "😢", "👏", "🔥", "🎉", "💯", "❤️", "🤣", "🥰", "😘", "😭", "😊"]
    },
    {
        title: "Дополнительно",
        emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩"]
    },
    {
        title: "Эмоции и люди",
        emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😍", "😘", "😗", "😙", "😚", "🤗"]
    },
    {
        title: "Животные и природа",
        emojis: ["🐶", "🐱", "🦁", "🐯", "🦊", "🐻", "🐼", "🐨", "🦄", "🐴", "🐸", "🐰", "🦓", "🦒", "🦔", "🦢", "🦩", "🐍", "🐢", "🐙"]
    },
    {
        title: "Еда и напитки",
        emojis: ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🥕", "🌽", "🥒"]
    },
    {
        title: "Активность",
        emojis: ["⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🥊", "🥋", "🎽", "🏋️‍♂️", "🤼‍♀️", "🤸‍♂️", "⛹️‍♂️", "🤺", "⛷️"],
    },
    {
        title: "Предметы",
        emojis: ["⌚", "📱", "💻", "🖥️", "🖨️", "🖱️", "💡", "🔦", "📡", "📞", "📟", "📠", "📺", "📻", "🎙️", "📷", "📹", "🎥", "📽️", "🎞️"]
    }
];




const CommentModal = ({ modal, setModal, postId, commentCount }: { modal: any, setModal: any, postId: any, commentCount: any }) => {
    // url-api
    let api = "https://instagram-api.softclub.tj"

    // states
    let [data, setData] = useState<any>([])
    let [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
    let [sound, setSound] = useState<boolean>(false)
    const [commentCounter, setCommentCounter] = useState<number>(commentCount);
    const [commentValue, setCommentValue] = useState<string>("");
    const sendSmile = (emoji: string) => setCommentValue((prev) => prev + emoji);


    // typeof image
    const getMediaType = (file: string) => {
        if (!file || typeof file !== 'string') return "unknown";
        const ext = file.split(".").pop()?.toLowerCase() || "";
        if (["mp4", "webm", "ogg"].includes(ext)) return "video";
        if (["jpg", "jpeg", "png", "webp", "svg"].includes(ext)) return "image";
        return "unknown";
    };

    // pause
    const videoRef = useRef<any>(null)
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

    //post Comment
    const postComment = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!commentValue.trim()) return;

        try {
            await axiosRequest.post("/Post/add-comment", {
                comment: commentValue,
                postId,
            });
            setCommentValue("");
            setCommentCounter((prev) => prev + 1);
        } catch (error) {
            console.error("Ошибка при отправке комментария:", error);
        }
    };


    // get postById
    async function getPostById() {
        if (!postId) return;

        try {

            console.log("postId:", postId);
            let { data } = await axiosRequest.get(`${api}/Post/get-post-by-id?id=${postId}`)
            setData(data.data)
        } catch (error) {
            console.error(error);
        }
    }

    // useEffect
    useEffect(() => {
        getPostById()
    }, [postId])
    return (
        <div>
            {
                modal && (
                    <div className="fixed z-[10] inset-5 bg-gray-100 bg-opacity-500 flex justify-center items-center w-[820px] h-[530px] m-[20px_auto] rounded-[5px] ">
                        <div className="flex justify-between w-full h-full ">
                            <button
                                onClick={() => setModal(false)}
                                className="relative block left-[1040px] bottom-[250px] text-2xl text-[40px] font-semibold">
                                <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0">
                                    <div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                        <svg aria-label="Close" className="x1lliihq x1n2onr6 x9bdzbf" fill="currentColor" height="18" role="img" viewBox="0 0 24 24" width="18">
                                            <title>Закрыть</title>
                                            <polyline fill="none" points="20.643 3.357 12 12 3.353 20.647" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
                                            </polyline>
                                            <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" x1="20.649" x2="3.354" y1="20.649" y2="3.354">
                                            </line>
                                        </svg>
                                    </div>
                                </div>
                            </button>
                            <div className="">
                                {
                                    data.images?.map((e: any) => {
                                        console.log(e)
                                        return <div key={e.postId}>
                                            {
                                                getMediaType(e) == "video" ? (<div className="w-[370px] h-[530px] relative right-[175px] ">
                                                    <video
                                                        ref={videoRef}
                                                        muted={!sound}
                                                        loop
                                                        className='w-full h-full '
                                                        src={`${api}/images/${e}`}>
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
                                                                clipRule="evenodd"
                                                                d="M1.5 13.3c-.8 0-1.5.7-1.5 1.5v18.4c0 .8.7 1.5 1.5 1.5h8.7l12.9 12.9c.9.9 2.5.3 2.5-1v-9.8c0-.4-.2-.8-.4-1.1l-22-22c-.3-.3-.7-.4-1.1-.4h-.6zm46.8 31.4-5.5-5.5C44.9 36.6 48 31.4 48 24c0-11.4-7.2-17.4-7.2-17.4-.6-.6-1.6-.6-2.2 0L37.2 8c-.6.6-.6 1.6 0 2.2 0 0 5.7 5 5.7 13.8 0 5.4-2.1 9.3-3.8 11.6L35.5 32c1.1-1.7 2.3-4.4 2.3-8 0-6.8-4.1-10.3-4.1-10.3-.6-.6-1.6-.6-2.2 0l-1.4 1.4c-.6.6-.6 1.6 0 2.2 0 0 2.6 2 2.6 6.7 0 1.8-.4 3.2-.9 4.3L25.5 22V1.4c0-1.3-1.6-1.9-2.5-1L13.5 10 3.3-.3c-.6-.6-1.5-.6-2.1 0L-.2 1.1c-.6.6-.6 1.5 0 2.1L4 7.6l26.8 26.8 13.9 13.9c.6.6 1.5.6 2.1 0l1.4-1.4c.7-.6.7-1.6.1-2.2z"
                                                                fillRule="evenodd"
                                                            ></path>
                                                        </svg>
                                                    )
                                                    }
                                                </div>) :
                                                    (
                                                        <div className="w-[370px] h-[530px] relative right-[198px] ">
                                                            <img className='w-full h-full ' src={`${api}/images/${e}`} alt="Image Home" />
                                                        </div>
                                                    )
                                            }
                                        </div>
                                        // getMediaType(data.images[0]) === "video" && (

                                        // )
                                    })
                                }
                                {
                                    // getMediaType(data.images[0]) === "image" && (

                                    // )
                                }
                            </div>
                            <div className="">
                                <div className="flex items-center justify-between relative right-[320px] top-[10px] ">
                                    <div className="flex items-center gap-[5px] ">
                                        <img className='w-[45px] h-[45px] rounded-[50%] ' src={data.userImage ? `${api}/images/${data.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                                        <div className="">
                                            <p>{data.userName}</p>
                                            <p>{data.title}</p>
                                        </div>
                                    </div>
                                    <div className="relative left-[290px] ">
                                        <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button">
                                            <div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                                <div className="x9f619 xjbqb8w x78zum5 x168nmei x13lgxp2 x5pf9jr xo71vjh x1n2onr6 x1plvlek xryxfnj x1c4vz4f x2lah0s xdt5ytf xqjyukv x6s0dn4 x1oa3qoh xl56j7k" >
                                                    <svg aria-label="Дополнительно" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                                        <title>Дополнительно</title>
                                                        <circle cx="12" cy="12" r="1.5">
                                                        </circle>
                                                        <circle cx="6" cy="12" r="1.5">
                                                        </circle>
                                                        <circle cx="18" cy="12" r="1.5">
                                                        </circle>
                                                    </svg>
                                                </div></div></div>
                                    </div>
                                </div>
                                <div className="relative right-[70px] ">
                                    {
                                        data?.comments?.map((e: any) => {
                                            return <div className='flex items-center justify-between '>
                                                {/* <div className=""> */}
                                                <img className='w-[45px] h-[45px] rounded-[50%] ' src={e.userImage ? `${api}/images/${e.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                                                <h3>{e.userName ? e.userName : "Kalla kalon"}</h3>
                                                {/* </div> */}
                                                <div className="">
                                                    <h3>{e.comment}</h3>
                                                </div>
                                            </div>
                                        })
                                    }
                                </div>
                                <form onSubmit={postComment} className="flex items-center justify-between gap-2 w-[470px] h-[50px] ">
                                    <input
                                        className="outline-none w-[360px] h-[35px] "
                                        value={commentValue}
                                        onChange={(e) => setCommentValue(e.target.value)}
                                        placeholder="Add a comment..."
                                        type="text"
                                    />

                                    <button type="submit" className="text-blue-600 font-semibold">
                                        {commentValue ? "Send" : ""}
                                    </button>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button className="p-1 ">
                                                😊
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-[250px] h-[200px] p-2 flex flex-col overflow-auto">
                                            {emojiCategories.map((category) => (
                                                <div key={category.title}>
                                                    <DropdownMenuLabel>{category.title}</DropdownMenuLabel>
                                                    <div className="flex flex-wrap gap-1 p-2">
                                                        {category.emojis.map((emoji) => (
                                                            <span
                                                                key={emoji}
                                                                className="cursor-pointer text-xl"
                                                                onClick={() => sendSmile(emoji)}
                                                            >
                                                                {emoji}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    <DropdownMenuSeparator />
                                                </div>
                                            ))}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </form>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default CommentModal




// import React, { useEffect, useState, useRef } from "react";
// import { X } from "lucide-react";
// import axios from "axios";

// const CommentModal = ({ modal, setModal, postId, commentCount }: { modal: any, setModal: any, postId: any, commentCount: any }) => {
//     const [post, setPost] = useState(null);
//     const videoRef = useRef(null);

//     useEffect(() => {
//         if (postId) {
//             axios.get(`/api/posts/${postId}`).then((response) => {
//                 setPost(response.data);
//             });
//         }
//     }, [postId]);

//     const togglePlayPause = () => {
//         if (videoRef.current) {
//             if (videoRef.current.paused) {
//                 videoRef.current.play();
//             } else {
//                 videoRef.current.pause();
//             }
//         }
//     };

//     if (!post) return null;

//     return (
//         <div className="">
//             {
//                 modal && (<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50">
//                     <div className="bg-white rounded-lg flex max-w-4xl w-full h-[90vh] overflow-hidden">
//                         {/* Левая часть: Изображение / Видео */}
//                         <div className="flex-1 bg-black flex items-center justify-center">
//                             {post.mediaType === "video" ? (
//                                 <video
//                                     ref={videoRef}
//                                     src={post.mediaUrl}
//                                     className="max-h-full w-auto cursor-pointer"
//                                     onClick={togglePlayPause}
//                                     controls
//                                 />
//                             ) : (
//                                 <img src={post.mediaUrl} alt="Post" className="max-h-full w-auto" />
//                             )}
//                         </div>

//                         {/* Правая часть: Комментарии и информация */}
//                         <div className="w-96 flex flex-col bg-white">
//                             {/* Хедер */}
//                             <div className="p-4 flex justify-between items-center border-b">
//                                 <div className="flex items-center space-x-2">
//                                     <img
//                                         src={post.userAvatar}
//                                         alt="User Avatar"
//                                         className="w-8 h-8 rounded-full"
//                                     />
//                                     <span className="font-semibold text-sm">{post.username}</span>
//                                 </div>
//                                 <button onClick={onClose} className="text-gray-600 hover:text-black">
//                                     <X size={24} />
//                                 </button>
//                             </div>

//                             {/* Комментарии */}
//                             <div className="flex-1 overflow-y-auto p-4 space-y-4">
//                                 {post.comments.map((comment) => (
//                                     <div key={comment.id} className="flex space-x-2">
//                                         <img
//                                             src={comment.userAvatar}
//                                             alt="Avatar"
//                                             className="w-6 h-6 rounded-full"
//                                         />
//                                         <div>
//                                             <span className="font-semibold text-sm">{comment.username}</span>
//                                             <p className="text-sm">{comment.text}</p>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* Футер */}
//                             <div className="p-4 border-t flex items-center">
//                                 <input
//                                     type="text"
//                                     placeholder="Добавьте комментарий..."
//                                     className="flex-1 p-2 text-sm border rounded-full outline-none"
//                                 />
//                                 <button className="ml-2 text-blue-500 text-sm font-semibold">Опубликовать</button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>)
//             }
//         </div>
//     );
// };

// export default CommentModal;