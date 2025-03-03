import { X } from "lucide-react";

export default function NotificationModal({set}:{set:any}){
    return (
      <div className="w-[400px] h-full bg-gray-100 dark:bg-black fixed top-0 left-[75px] z-[10]">
        <div className="flex justify-between items-center p-5">
          <h1 className="text-[23px] font-bold">Уведомления</h1>
          <button onClick={()=>set(false)}><X /></button>
        </div>
        <div className="p-[10px_20px] flex items-center gap-3 relative">
          <img src="https://m.media-amazon.com/images/I/61alflToYuL.jpg" className="w-12 h-12 rounded-full" />
          <p className="font-bold">Запросы на подписку</p>
          <button className="w-full h-full absolute top-0 left-0 hover:bg-[#80808031]"></button>
        </div>
      </div>
    )
}