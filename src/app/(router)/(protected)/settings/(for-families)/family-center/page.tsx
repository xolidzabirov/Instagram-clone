export default function PageForFamilies(){
    return (
        <div className="flex justify-center">
            <div className="flex flex-col gap-[23px]">
                <h1 className="text-[22px] font-bold">Родительский контроль</h1>
                <div className="w-[610px] border-b flex flex-col items-center gap-[20px] p-[30px_0px]">
                    <h2 className="text-[20px] font-semibold">Контроль в Instagram</h2>
                    <p className="font-light text-[14px] tracking-[1px]">
                        Подростки могут разрешить родителям или опекунам контролировать свой  <br />
                        аккаунт (аккаунт Instagram), предоставлять им дополнительную поддержку и <br />
                        ограничивать время использования приложения.
                    </p>
                    <p className="font-light text-[14px] tracking-[1px]">
                        Родители или подростки могут выключить родительский контроль в любой   <br />
                        момент. Он выключается автоматически, когда подростку исполняется 18 лет.
                    </p>
                    <p className="font-light text-[14px] tracking-[1px]">
                        Родительский контроль — это новая функция, в которую скоро будет    <br />
                        добавлено ещё больше возможностей. Подробнее о родительском контроле
                    </p>
                </div>
                <button className="text-blue-500">Далее</button>
                <p className="text-[12px] font-light text-center">Если вы родитель, укажите дату вашего рождения.</p>
            </div>
        </div>
    )
}