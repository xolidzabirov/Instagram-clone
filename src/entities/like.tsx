"use client"

import { axiosRequest } from '@/shared/utils/axiosRequest'
import React, { useState } from 'react'

const Like = ({ postId, postLike, postLikeCount }: { postId: number | string, postLike: boolean, postLikeCount: number }) => {
    // url api-like
    let api = "/Post/like-post"

    // states
    let [like, setLike] = useState<boolean>(postLike)
    let [counterLike, setCounterLike] = useState<number>(postLikeCount)


    // post like Function
    async function postLike2() {
        try {
            await axiosRequest.post(`${api}?postId=${postId}`)
            if (like && counterLike >= 0) {
                setCounterLike(counterLike + 1)
            } else if(counterLike >= 1) {
                setCounterLike(counterLike - 1)
            }
        } catch (error) {
            console.error(error);
        }
    }


    return (
        <>
            {
                like ? <div onClick={() => { postLike2(), setLike(!like) }} className="">
                    <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0">
                        <div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                            <span className="">
                                <svg aria-label="Нравится" className="x1lliihq x1n2onr6 xyb1xck" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                                    <title>Нравится</title>
                                    <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z">
                                    </path>
                                </svg>
                            </span>
                        </div>
                    </div>
                    <p className='mt-[5px] '>{`${counterLike} likes`}</p>
                </div>
                    :
                    <div onClick={() => { postLike2(), setLike(!like) }} className="">
                        <div className="x1i10hfl x972fbf xcfux6l x1qhh985 xm0m39n x9f619 xe8uvvx xdj266r x11i5rnm xat24cr x1mh8g0r x16tdsg8 x1hl2dhg xggy1nq x1a2a7pz x6s0dn4 xjbqb8w x1ejq31n xd10rxx x1sy0etr x17r0tee x1ypdohk x78zum5 xl56j7k x1y1aw1k x1sxyh0 xwib8y2 xurb0ha xcdnw81" role="button" tabindex="0">
                            <div className="x6s0dn4 x78zum5 xdt5ytf xl56j7k">
                                <span className="">
                                    <svg aria-label="Не нравится" className="x1lliihq x1n2onr6 xxk16z8" fill="currentColor" height="24" role="img" viewBox="0 0 48 48" width="24">
                                        <title>Не нравится</title>
                                        <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z">
                                        </path>
                                    </svg>
                                </span>
                            </div>
                        </div>
                        <p className='mt-[5px] '>{`${counterLike} likes`}</p>
                    </div>
            }
        </>
    )
}

export default Like
