export default function PageHelp(){
    return (
        <div className="flex justify-center">
            <div className="flex flex-col gap-[30px]">
                <h1 className="text-[20px] font-bold">Помощь</h1>
                <div className="w-[610px]">
                    <button className="w-full h-[40px] text-start pl-[20px]">Справочный центр</button>
                    <button className="w-full h-[40px] text-start pl-[20px]">Статус аккаунта</button>
                    <button className="w-full h-[40px] text-start pl-[20px]">Конфиденциальность и безопасность</button>
                    <button className="w-full h-[40px] text-start pl-[20px]">Запросы поддержки</button>
                </div>
            </div>
        </div>
    )
}