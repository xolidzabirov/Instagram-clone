'use client'
import ChatsInfoIcon from "@/shared/ui/chatsInfoIcon";
import ChatsVideoIcon from "@/shared/ui/chatsVideoIcon";
import PhoneIcon from "@/shared/ui/phoneIcon";
import { axiosRequest } from "@/shared/utils/axiosRequest";
import { getToken } from "@/shared/utils/token";
import axios from "axios";
import { log } from "console";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";


export default function PageChatById() {
    let [data,setData]=useState([])

    let idUser=useSelector((store)=>store.chats.idUser)
    console.log(idUser);
    const [token, setToken] = useState(null);
    useEffect(() => {
        setToken(localStorage.getItem("access_token"));
      }, []);
    async function getdataProfile() {
        try {
            let {data}=await axios.get(`https://instagram-api.softclub.tj/UserProfile/get-user-profile-by-id?id=${idUser}`,
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            )
            setData(data.data)            
        } catch (error) {
            console.error(error);
            
        }
    }
     
    useEffect(()=>
    {
        getdataProfile()
    },[])
    
    const { id } = useParams()
    const [state, setState] = useState([])
    async function getChatById() {
        try {
            const { data } = await axiosRequest.get("Chat/get-chat-by-id?chatId=" + id)
            setState(data?.data)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getChatById()
    }, []);

    

    return <>
        <div className="w-[99%]">
            <div className="shadow  p-2 w-[100%]">
                <h1>{data.userName}</h1>
                {/* {
                if(state.userId!=getToken().userId){
                    state.map(() => {
                        return<>
                        
                        </>
                    })
                }} */}

                {/* {state.map((user) => {
                    cnt++
                    if (cnt = 1) {

                        return <>
                            <div key={user.userId} className="flex gap-4 bg-white justify-between ">
                                <div className="flex items-center gap-4">
                                    <Image
                                        src={`https://instagram-api.softclub.tj/images/${user.userImage}`}
                                        width={45}
                                        height={45}
                                        alt=""
                                        className=" rounded-[50%]" />
                                    <h1 className="font-bold">{getToken().name}</h1>
                                </div>
                                <div className="flex items-center justify-around w-[15%] ">
                                    <PhoneIcon width="24px" height="24px" ></PhoneIcon>
                                    <ChatsVideoIcon width="24px" height="24px" />
                                    <ChatsInfoIcon width="24px" height="24px" />
                                </div>

                            </div>
                        </>
                    }
                })} */}
                {/* {state.userName} */}
            </div>
            {state.map((el) => {
                console.log(el)
                return <div key={el.messageId}>
                    <h1>{el.messageText}</h1>
                </div>
            })}
        </div>
    </>
}