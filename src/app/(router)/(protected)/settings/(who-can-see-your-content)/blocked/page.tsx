export default function PageBlocked() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Заблокированные аккаунты</h1>
        <p>Вы всегда можете блокировать людей из их профиля.</p>
        <div className="w-[600px] min-h-[300px]" style={true ? {display: 'flex', justifyContent: 'center', alignItems: 'center'} : {}}>
          {
            false ? <div></div>
            : <p className="text-[13px]">Вы никого не заблокировали.</p>
          }
        </div>
      </div>
    </div>
  );
}