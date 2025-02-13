import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useState } from 'react'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/shared/ui/carousel"

const FollowingPost = () => {
    // url api
    let api = "https://instagram-api.softclub.tj/Post/get-posts"

    // states
    let [followingPosts, setFollowingPosts] = useState([])
    let [settingsModal, setSettingModal] = useState(false)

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
        <div className='w-[400px] m-auto '>
            {
                followingPosts.map((e) => {
                    return <div>
                        <div className="flex items-center justify-between w-[100%] ">
                            <div className="flex items-center justify-center gap-[0px] ">
                                <img
                                    className="min-w-[38px] min-h-[38px] max-w-[38px] max-h-[38px] rounded-[50%] m-auto "
                                    src={e.userImage ? `https://instagram-api.softclub.tj/images/${e.userImage}`
                                        :
                                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQAD2Q7OKP_mz-6KzPdn7TnnQL1ouMs13Bhw&s"}
                                    alt=""
                                />
                                <p>{e.userName}</p>
                                <p>{e.firstName}</p>
                            </div>
                            <svg onClick={() => setSettingModal(true)} aria-label="Дополнительно" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                <title>Дополнительно</title>
                                <circle cx="12" cy="12" r="1.5"></circle><circle cx="6" cy="12" r="1.5"></circle><circle cx="18" cy="12" r="1.5"></circle>
                            </svg>
                        </div>
                        <Carousel className="w-full max-w-xs">
                            <CarouselContent>
                                {Array.from({ length: e.images.length}).map((_, index) => (
                                    <CarouselItem key={index}>
                                        <div className="p-1">
                                           {
                                             e.images.map((e:any) => {
                                                return <>
                                                        {
                                                            e.includes("mp4") ? <video src={e}></video> : <img src={e} alt="" />
                                                        }
                                                </>
                                             })
                                           }
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious />
                            <CarouselNext />
                        </Carousel>
                    </div>
                })
            }
            {
                settingsModal && (<div className='w-[400px] m-auto bg-white shadow-[0px_0px_15px_10px_gray] border-collapse relative bottom-[460px] rounded-[10px] p-[10px_0px] '>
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
