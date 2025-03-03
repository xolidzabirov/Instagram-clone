export default function PageHiddenAccounts() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h2 className="text-[20px] font-bold">Скрытые аккаунты</h2>
        <div className="w-[610px] min-h-[350px]" style={true ? {display: 'flex', justifyContent: 'center', alignItems: 'center'} : {}}>
            {
              false ? <div></div>
              : <p className="text-[13px]">Нет скрытых пользователей.</p>
            }
          </div>
      </div>
    </div>
  )
}