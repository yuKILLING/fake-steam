import SteamLogo from "./steam-logo";

export default function Navbar() {
  return (
    <nav className="flex items-center gap-5">
      <SteamLogo />
      <ul className="flex gap-5 font-semibold">
        <li className="uppercase text-[#dcdedf] hover:text-white cursor-pointer">
          Store
        </li>
        <li className="uppercase text-[#1a9fff] cursor-pointer underline underline-offset-5 decoration-2">
          Community
        </li>
        <li className="uppercase text-[#dcdedf] hover:text-white cursor-pointer">
          About
        </li>
        <li className="uppercase text-[#dcdedf] hover:text-white cursor-pointer">
          Support
        </li>
      </ul>
    </nav>
  );
}
