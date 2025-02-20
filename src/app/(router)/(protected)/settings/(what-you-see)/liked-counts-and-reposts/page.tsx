export default function PageLikedCountsAndReposts(){
    return (
        <div className="flex justify-center">
            <div className="flex flex-col gap-[30px]">
                <h1 className="text-[20px] font-bold">Число отметок "Нравится" и репостов</h1>
                <div className="w-[610px] flex justify-between items-center">
                    <h3>Скрывать число отметок "Нравится" и поделившихся</h3>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
                        <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
                        </div>
                    </label>
                </div>
                <p className="text-[13px] font-light">
                    В Instagram будет скрыто число отметок "Нравится" в публикациях и видео Reels от других аккаунтов. Вы <br />
                    можете скрыть число отметок "Нравится" для своих публикаций и видео Reels в разделе "Расширенные <br />
                    настройки", перед тем как поделиться.
                </p>
                <p className="text-[13px] font-light">
                В Threads число отметок "Нравится", просмотров, репостов и цитирований публикаций, размещенных <br />
                другими профилями, будет скрыто. Вы можете скрыть эти данные в своих публикациях через меню настроек <br />
                отдельной публикации. <a href="https://help.instagram.com/" target="_blank" className="font-medium">Подробнее</a>
                </p>
            </div>
        </div>
    )
}