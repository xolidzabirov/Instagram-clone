import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useEffect, useState } from 'react'
// import { Card, CardContent } from "@/shared/ui/card"
// import {
//     Carousel,
//     CarouselContent,
//     CarouselItem,
//     CarouselNext,
//     CarouselPrevious,
// } from "@/shared/ui/carousel"

const FollowingPost = () => {
    // url api
    let api = "https://instagram-api.softclub.tj/Post/get-posts"

    // states
    let [followingPosts, setFollowingPosts] = useState([])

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
                                <p></p>
                            </div>
                            <svg aria-label="Дополнительно" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                <title>Дополнительно</title>
                                <circle cx="12" cy="12" r="1.5"></circle><circle cx="6" cy="12" r="1.5"></circle><circle cx="18" cy="12" r="1.5"></circle>
                            </svg>
                        </div>
                        {/* <Carousel className="w-full max-w-xs">
                            <CarouselContent>
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <CarouselItem key={index}>
                                        <div className="p-1">
                                            <Card>
                                                <CardContent className="flex aspect-square items-center justify-center p-6">
                                                    <span className="text-4xl font-semibold">{index + 1}</span>
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious />
                            <CarouselNext />
                        </Carousel> */}
                    </div>
                })
            }
        </div>
    )
}

export default FollowingPost
