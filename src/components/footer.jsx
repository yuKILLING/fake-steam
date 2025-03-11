export default function Footer() {
  return (
    <footer className="flex flex-col justify-center items-center pt-16 bg-[#181A21]">
      <div className="flex max-w-[600px] gap-12">
        <div className="flex flex-col justify-center items-center gap-3 w-[330px]">
          <span className="text-[20px] font-extrabold">New to Steam?</span>
          <button className="login-button lg:h-8 self-center lg:w-44">
            Create an account
          </button>
        </div>
        <div className="flex flex-col max-w-[300px] text-[14px] text-[#b8b6b4] justify-center items-center">
          <span className="text-center tracking-tight">
            It's free and easy. Discover thousands of games to play with
            millions of new friends.
          </span>
          <a
            className="text-center underline cursor-pointer hover:text-white"
            href="https://store.steampowered.com/about"
            target="_blank"
          >
            Learn more about Steam
          </a>
        </div>
      </div>

      <div className="mt-12 flex gap-2 inher">
        <div>
          <img src="/src/assets/valve-logo.png" alt="Valve logo" />
        </div>
        <div className="flex flex-col text-[12px] max-w-[770px] gap-3">
          <div className="flex flex-col">
            <span className="text-[#b8b6b4]">
              © Valve Corporation. All rights reserved. All trademarks are
              property of their respective owners in the US and other countries.
            </span>
            <span className="text-[#b8b6b4]">
              Some geospatial data on this website is provided by{" "}
              <a
                href="https://steamcommunity.com/linkfilter/?u=http%3A%2F%2Fwww.geonames.org"
                className="text-[#C6D4DF]"
              >
                geonames.org.
              </a>
            </span>
          </div>
          <div className="flex gap-2">
            <a
              className="text-[#C6D4DF] hover:text-white cursor-pointer"
              href="https://store.steampowered.com/privacy_agreement/"
              target="_blank"
            >
              Privacy Policy
            </a>
            <span className="text-[#b8b6b4]">|</span>
            <a
              className="text-[#C6D4DF] hover:text-white cursor-pointer"
              href="https://store.steampowered.com/legal/"
              target="_blank"
            >
              Legal
            </a>
            <span className="text-[#b8b6b4]">|</span>
            <a
              className="text-[#C6D4DF] hover:text-white cursor-pointer"
              href="https://store.steampowered.com/subscriber_agreement/"
              target="_blank"
            >
              Steam Subscriber Agreement
            </a>
            <span className="text-[#b8b6b4]">|</span>
            <a
              className="text-[#C6D4DF] hover:text-white cursor-pointer"
              href="https://store.steampowered.com/account/cookiepreferences/"
              target="_blank"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
