export default function PageRepostSettings() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Возможность делиться контентом</h1>
        <h3 className="font-bold">Чем люди могут делиться в Instagram</h3>
        <div className="w-[610px] h-[100px] rounded-3xl p-[20px] border flex justify-between items-center">
          <div>
            <h3 className="font-medium">Истории в сообщениях</h3>
            <p className="font-light text-[13px] leading-[15px]">Разрешите людям отправлять ваши истории в сообщениях другим пользователям <br /> 
            Instagram. Ваши истории могут видеть только ваши подписчики.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
              <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
            </div>
          </label>
        </div>
        <h3 className="font-bold">Где вы делитесь своими историями и публикациями вне Instagram</h3>
        <div className="w-[610px] space-y-3">
          <h4>Опубликовать историю на Facebook</h4>
          <form className="h-[100px] rounded-2xl border p-[0px_15px]">
            <label className="h-1/2 flex justify-between items-center cursor-pointer">
              <input type="radio" name="tags" className="hidden peer" />
              <span className="font-light peer-checked:font-normal">Вкл.</span>
              <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
            </label>
            <label className="h-1/2 flex justify-between items-center cursor-pointer">
              <input type="radio" name="tags" className="hidden peer" />
              <span className="font-light peer-checked:font-normal">Выкл.</span>
              <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
            </label>
          </form>
        </div>
      </div>
    </div>
  )
}