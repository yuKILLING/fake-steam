export default function Header() {
  return (
    <header className="ml-auto">
      <div className="flex items-center gap-2 text-[11px]">
        <div className="bg-[#5c7e10] hover:bg-[#6C9018] flex gap-2 items-center p-1 px-2">
          <div>
            <img src="/src/assets/icons/download.png" />
          </div>
          <button className="">
            <span className="text-white">Install Steam</span>
          </button>
        </div>
        <span className="text-[#b8b6b4] hover:text-white">login</span>

        <span className="text-[#b8b6b4]">|</span>

        <span className="text-[#b8b6b4] hover:text-white cursor-pointer">
          language
        </span>
      </div>
    </header>
  );
}
