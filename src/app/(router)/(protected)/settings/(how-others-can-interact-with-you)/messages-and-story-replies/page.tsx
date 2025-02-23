
export default function PageMessagesAndStoryReplies() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Сообщения и ответы на истории</h1>
        <h2 className="text-[16px] font-bold">Как пользователи могут с вами связаться</h2>
        <div className="w-[610px] h-[100px] rounded-2xl border">
          <button className="w-full h-1/2 text-start pl-[20px]">Настройки сообщений</button>
          <button className="w-full h-1/2 text-start pl-[20px]">Ответы на истории</button>
        </div>
        <h2 className="text-[16px] font-bold">Кто видит, когда вы в сети</h2>
        <div className="w-[610px] h-[65px] rounded-2xl border">
          <button className="w-full h-full text-start pl-[20px]">Показывать статус "В сети"</button>
        </div>
      </div>
    </div>
  )
}
