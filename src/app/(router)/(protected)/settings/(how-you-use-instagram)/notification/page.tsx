export default function PageNotification(){
    return <div className="flex justify-center">
        <div className="flex flex-col gap-[30px]">
            <h1 className="text-[20px] font-bold">Уведомления</h1>
            <div className="w-[550px] h-[100px] rounded-2xl border">
                <button className="w-full h-1/2 text-start pl-[20px]">Push-уведомления</button>
                <button className="w-full h-1/2 text-start pl-[20px]">Уведомления по электронной почте</button>
            </div>
        </div>
    </div>
}
