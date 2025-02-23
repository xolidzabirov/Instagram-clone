export default function AccountPrivacy() {
  return ( 
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Конфиденциальность аккаунта</h1>
        <div className="w-[650px] h-[160px] rounded-3xl p-[20px] border flex justify-between items-center">
          <div>
            <h3 className="font-medium">Закрытый аккаунт</h3>
            <p className="font-light text-[13px] leading-[15px]">
              Если у вас общедоступный аккаунт, ваш профиль и публикации видны всем пользователям в <br /> 
              сети Instagram и вне ее, даже если у них нет аккаунта Instagram. <br />
              Если у вас конфиденциальный аккаунт, только одобренные вами подписчики будут видеть <br />
              ваши публикации, в том числе фото и видео на страницах хэштегов и мест, а также список <br />
              ваших подписчиков и подписок. Определенная информация в вашем профиле, например <br />
              фото профиля и имя пользователя, видна всем в сети Instagram и вне ее. <a href="https://help.instagram.com/" target="_blank" className="font-medium">Подробнее</a>
            </p>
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
  )
}