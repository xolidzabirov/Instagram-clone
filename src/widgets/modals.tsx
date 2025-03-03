import { X } from "lucide-react";

export function TellAboutProblem({set}:{set:any}){
    return (
        <div className="w-full h-full bg-[#00000040] fixed top-0 left-0 flex justify-center items-center z-[15] transition-all">
            <div className="w-[400px] rounded-2xl bg-[#4c4c4c] relative pb-[10px]">
                <div className="h-[40px] flex justify-center items-center border-b border-[gray]">
                    <h1 className="font-bold">Сообщить о проблеме</h1>
                    <div onClick={()=>set(false)} className="absolute top-2 right-2 cursor-pointer"><X/></div>
                </div>
                <div className="p-[15px] pb-0">
                    <textarea className="m-auto w-[370px] h-[125px] p-[5px_10px] border border-[gray] bg-transparent" placeholder="Опишите проблему как можно подробнее..."></textarea>
                </div>
                <div className="flex justify-between p-[15px]">
                    <button className="w-[140px] h-[30px] rounded-[8px] bg-blue-500">Отправить отчет</button>
                    <button className="w-[130px] h-[30px] rounded-[8px] bg-[gray]">Добавить файл</button>
                </div>
                <p className="text-[13px] pl-[15px]">Ваше имя пользователя Instagram и информация о браузере <br /> будут автоматически включены в ваше сообщение.</p>
            </div>
        </div>
    )
}

export function SwitchingAccounts({set}:{set:any}){
    return (
        <div className="w-full h-full bg-[#00000040] fixed top-0 left-0 flex justify-center items-center z-[15] transition-all">
            <div className="w-[400px] h-[420px] rounded-2xl bg-[#4c4c4c]">
                <div className="h-[40px] relative">
                    <div onClick={()=>set(false)} className="cursor-pointer absolute top-2 right-2"><X /></div>
                </div>
                <img src='https://logodix.com/logo/14876.png' className="w-[60%] m-[30px_auto]"/>
                <div className="text-center space-y-2">
                    <input className="w-[270px] h-[35px] pl-[10px] placeholder:text-[13px]" type="text" placeholder="Телефон, имя пользователя или эл. адрес"/>
                    <input className="w-[270px] h-[35px] pl-[10px] placeholder:text-[13px]" type="password" placeholder="Пароль"/>
                </div>
                <div className="w-[270px] m-[20px_auto] flex gap-2">
                    <input type="checkbox" className="w-[20px] h-[20px]"/>
                    <p className="text-[13px]">Сохранить данные входа</p>
                </div>
                <div className="text-center flex flex-col items-center gap-4">
                    <button className="w-[270px] h-[30px] rounded-lg bg-blue-500">Войти</button>
                    <button>Забыли пароль?</button>
                </div>
            </div>
        </div>
    )
}