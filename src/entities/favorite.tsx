import { axiosRequest } from '@/shared/utils/axiosRequest';
import React, { useState } from 'react'

const Favorite = ({ postFavorite, postId }: { postFavorite: boolean, postId: number | string }) => {

    // states
    let [favorite, setFavorite] = useState<boolean>(postFavorite)



    // favorite function
    async function postFavoriteFunc() {
        try {
            const response = await axiosRequest.post(`/Post/add-post-favorite`, 
                {
                    postId: postId
                }
            );
            console.log(response.data)
            setFavorite(!favorite)
        } catch (error) {
            console.error(error);
        }
    }
    
    return (
        <>
            {
                favorite ?
                    <div onClick={() => {postFavoriteFunc(), setFavorite(!favorite)}} className="">
                        <svg aria-label="Удалить" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                            <title>Удалить</title>
                            <path d="M20 22a.999.999 0 0 1-.687-.273L12 14.815l-7.313 6.912A1 1 0 0 1 3 21V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1Z">
                            </path>
                        </svg>
                    </div>
                    :
                    <div onClick={() => {postFavoriteFunc(), setFavorite(!favorite)}} className="">
                        <svg aria-label="Сохранить" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="24" role="img" viewBox="0 0 24 24" width="24">
                            <title>Сохранить</title>
                            <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                            </polygon>
                        </svg>
                    </div>
            }
        </>
    )
}

export default Favorite
