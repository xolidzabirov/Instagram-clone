// 'use client'
// import { getChatByid } from "@/entities/chats/api/chats-by-id";
// import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default async function PageChatById({params,}:{params:Promise<{id:string}>}) {
    const id=(await  params).id
    const dispatch=useDispatch()

    // useEffect(() => {
    //     dispatch(getChatByid(id))
    
    // }, []);


    return <>
    <div>
        page Chat By Id {id}
    </div>
    </>

}