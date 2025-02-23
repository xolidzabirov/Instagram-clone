export default function PageTypeOfAccountAndTools(){
    return (
        <div className="flex justify-center">
            <div className="flex flex-col gap-[30px]">
                <h1 className="text-[20px] font-bold">Тип аккаунта и инструменты</h1>
                <h3 className="font-bold">Тип аккаунта</h3>
                <div className="w-[610px] h-[65px] rounded-2xl border">
                    <button className="w-full h-full text-[14px] text-start pl-[20px]">Переключение на профессиональный аккаунт</button>
                </div>
            </div>
        </div>
    )
}