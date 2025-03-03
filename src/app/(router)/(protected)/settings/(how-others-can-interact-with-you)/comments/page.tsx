export default function Comment(){
    return <div className="flex justify-center">
        <div className="flex flex-col gap-[30px]">
            <h1 className="font-bold text-[20px]">Комментарии</h1>
            <div className="w-[610px] flex justify-between items-center">
                <div>
                    <h3>Разрешить комментировать c GIF</h3>
                    <p className="font-light text-[13px] mt-[10px]">Люди смогут добавлять GIF в комментариях к вашим публикациям и видео Reels.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
                        <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
                    </div>
                </label>
            </div>
        </div>
    </div>
}