export default function PageArchivingAndDownloading() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col gap-[30px]">
        <h1 className="text-[20px] font-bold">Архивирование и скачивание</h1>
        <h3 className="font-bold">Сохранение в архив</h3>
        <div className="w-[610px] h-[100px] rounded-2xl p-[20px] border flex justify-between items-center">
          <div>
            <h3 className="font-medium">Сохранить историю в архив</h3>
            <p className="font-light text-[13px] leading-[15px]">
              Автоматически сохраняйте фото и видео в архиве, чтобы не занимать место на телефоне. <br /> 
              Архив видите только вы.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-[40px] h-[24.6px] bg-gray-700 rounded-full p-[2px] peer-checked:bg-gray-300 peer-checked:pl-[17.5px] transition-all">
              <div className="w-[21px] h-[21px] bg-black rounded-full"></div>
            </div>
          </label>
        </div>
      </div>
    </div>
  )
}
