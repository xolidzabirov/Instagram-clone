export default function PageTagsAndMentions() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[10px]">
        <h1 className="font-bold text-[20px] mb-[30px]">Метки и упоминания</h1>
        <h3>Кто может отмечать вас</h3>
        <p className="text-[13px] font-light">
          Выберите, кто может отмечать вас на фото и видео. Пользователь, который попытается вас отметить, увидит, <br /> 
          разрешаете ли вы это сделать.
        </p>
        <form className="w-[610px] h-[150px] rounded-2xl border p-[0px_15px]">
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Разрешить метки любым пользователям</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Разрешить метки только людям, на которых вы подписаны</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Запретить метки</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
        </form>
        <div className="h-[70px] rounded-2xl border">
          <button className="w-full h-full text-start pl-[20px]">Одобрать метки вручную</button>
        </div>
        <h3>Кто может @упоминать вас</h3>
        <p className="text-[13px] font-light">
          Укажите, кто может @упоминать вас в историях, заметках, комментариях, прямых эфирах и подписях в <br /> 
          публикациях. Люди, которым вы запретили себя @упоминать, увидят сообщение о том, что вы не <br />
          разрешаете @упоминания.
        </p>
        <form className="w-[610px] h-[150px] rounded-2xl border p-[0px_15px]">
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Разрешить упоминания для всех</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Разрешить упоминания людям, на которых вы подписаны</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
          <label className="h-[33%] flex justify-between items-center cursor-pointer">
            <input type="radio" name="tags" className="hidden peer" />
            <span className="font-light peer-checked:font-normal">Запретить упоминания</span>
            <div className="w-5 h-5 rounded-full border border-gray-400 peer-checked:bg-white"></div>
          </label>
        </form>
      </div>
    </div>
  )
}