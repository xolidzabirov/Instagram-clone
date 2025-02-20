export default function RestrictedAccounts() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Аккаунты с ограничениями</h1>
        <p className="font-light">
          Оградите себя от нежелательного внимания, не блокируя ваших знакомых <br />
          и не отменяя подписку на них. Перейдя в их профиль, вы можете установить  <br />
          для них ограничения. <button className="font-medium">Подробнее об этой функции</button>
        </p>
        <div className="w-[610px] min-h-[250px]" style={true ? {display: 'flex', justifyContent: 'center', alignItems: 'center'} : {}}>
          {
            false ? <div></div>
            : <p className="text-[13px]">Нет аккаунтов, которым вы ограничили доступ.</p>
          }
        </div>
      </div>
    </div>
  );
}