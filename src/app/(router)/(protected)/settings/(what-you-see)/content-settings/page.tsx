export default function PageLikeCount() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="font-bold text-[20px]">Настройки контента</h1>
        <h3 className="font-bold">Контент из аккаунтов, на которые вы не подписаны</h3>
        <div className="w-[610px] h-[65px] rounded-2xl border">
          <button className="w-full h-full text-start pl-[20px]">Потенциально неприемлемый контент</button>
        </div>
      </div>
    </div>
  )
}