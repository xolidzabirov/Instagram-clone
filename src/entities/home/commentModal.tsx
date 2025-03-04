import { axiosRequest } from '@/shared/utils/axiosRequest';
import React, { useEffect, useRef, useState } from 'react'

const CommentModal = ({ modal, setModal, postId }: { modal: any, setModal: any, postId: any }) => {
    // url-api
    let api = "https://instagram-api.softclub.tj"

    // states
    let [data, setData] = useState<any>({})
    let [playingVideoId, setPlayingVideoId] = useState<string | null>(null)
    let [sound, setSound] = useState<boolean>(false)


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


    // get postById
    async function getPostById() {
        try {
            let { data } = await axiosRequest(`${api}/Post/get-post-by-id?id=${postId}`)
            setData(data)
        } catch (error) {
            console.error(error);
        }
    }

    // useEffect
    useEffect(() => {
        getPostById()
    }, [])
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
                                    getMediaType(data.images[0]) === "video" && (
                                        <div className="w-[400px] h-[430px] ">
                                            <video
                                                ref={videoRef}
                                                muted={!sound}
                                                loop
                                                className='w-full h-full '
                                                src={`${api}/images/${data.images[0]}`}>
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
                                        </div>
                                    )
                                }
                                {
                                    getMediaType(data.images[0]) === "image" && (
                                        <div className="w-[400px] h-[430px] ">
                                            <img className='w-full h-full ' src={`${api}/images/${data.images[0]}`} alt="Image Home" />
                                        </div>
                                    )
                                }
                            </div>
                            <div className="">
                                <div className="flex  ">
                                    <img className='w-[35px] h-[35px] rounded-[50%] ' src={data.userImage ? `${api}/images/${data.userImage}` : "https://as1.ftcdn.net/v2/jpg/03/46/83/96/1000_F_346839683_6nAPzbhpSkIpb8pmAwufkC7c5eD7wYws.jpg"} alt="" />
                                    <p>{data.userName}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default CommentModal
