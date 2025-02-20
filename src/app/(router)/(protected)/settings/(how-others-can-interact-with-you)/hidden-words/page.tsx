export default function PageHiddenWords() {
  {
    return (
      <div className="flex justify-center">
        <div className="flex flex-col gap-[20px]">
          <h1 className="font-bold text-[20px]">Скрытые слова</h1>
          <h3 className="font-bold">Оскорбительные слова и фразы</h3>
          <p className="text-[13px] font-light">Если эти функции включены, Instagram автоматически скрывает некоторые комментарии и запросы на <br /> переписку.</p>
          <div className="w-[610px] flex justify-between items-center">
            <p>Скрывать комментарии</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
                <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
              </div>
            </label>
          </div>
          <p className="text-[13px] font-light">
            Комментарии, которые могут быть оскорбительными, будут скрыты в отдельном разделе ваших публикаций, <br /> видео Reels, прямых эфиров, видео и каналов.
          </p>
          <div className="w-[610px] flex justify-between items-center">
            <p>Расширенная фильтрация комментариев</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
                <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
              </div>
            </label>
          </div>
          <p className="text-[13px] font-light">Даже комментарии, соответствующие нашим критериям, будут скрыты.</p>
          <div className="w-[610px] flex justify-between items-center">
            <p>Скрыть запросы на переписку</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
                <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
              </div>
            </label>
          </div>
          <p className="text-[13px] font-light">
            Запросы на переписку, которые могут содержать оскорбления, будут перемещены в папку скрытых <br />
            запросов. Мы также будем фильтровать уведомления о таких сообщениях.
          </p>
          <h3 className="font-bold">Пользовательские слова и фразы</h3>
          <div className="w-[610px] h-[65px] rounded-2xl border">
            <button className="w-full h-full text-start pl-[20px]">Управлять списком слов и словосочетаний</button>
          </div>
        </div>
      </div>
    )
  }
}
