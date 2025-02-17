'use client'

import { AppDispatch } from "@/app/store/store";
import { getChats } from "@/entities/chats/api/chats";
import { getId } from "@/entities/chats/reducer/chatsSlice";
import { getToken } from "@/shared/utils/token";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function LayoutChats({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  const dispatch=useDispatch<AppDispatch>()
  
  function goto(id,idUser)
  {
    dispatch(getId(idUser))
    router.push(`/chats/${id}`)
  }

  const { data } = useSelector((store) => store.chats)
  const { loading } = useSelector((store) => store.chats)
  const router = useRouter()

  // console.log(getToken())
  // console.log("data",data.data);

  useEffect(() => {
    dispatch(getChats())
  }, []);
  
    // console.log(data);
    


  return (
    <>
      <div className="bg-white w-[79vw] flex   shadow ">
        <div className="border-r-[2px] border-r-gray-300">
          <div className="bg-white w-[22vw] flex justify-between items-center  p-2">
            <div className="flex   gap-4 items-center">
              <h1 className="font-bold text-[20px]">{getToken().name}</h1>
              <h1>▼</h1>
            </div>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-square-pen"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" /></svg>
            </span>
          </div>
          <div className="bg-white flex justify-between items-center  mb-[3vh] mt-[3vh] p-2">
            <h1 className="font-bold">Cообщение</h1>
            <span className="font-medium text-[gray]">Запросы</span>
          </div>
          <div  className="max-h-[80vh] overflow-y-auto">
            {data.map((el:any) => {
              return <div key={el.chatId} onClick={() => goto(el.chatId,el.receiveUserId)} className="flex mb-1 mt-1 items-center gap-4 p-2  " >
                
                <Image
                  src={`https://instagram-api.softclub.tj/images/${el.receiveUserImage}`}
                  width={60}
                  height={60}
                  alt="" 
                  className=" rounded-[50%]"
                />
                <div className="p-1">
                  <h1 className="font-bold">{el.receiveUserName}</h1>
                  <span>Вы отправили сообщение</span>
                </div>
              </div>
            })}
          </div>
        </div>


        {loading && <h1>Loading...</h1>}
        {/* <div className="bg-gray-200 p-2">
        </div> */}
          {children}
      </div>
    </>
  );
}
