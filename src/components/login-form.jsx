import Checkbox from "./shared/checkbox";
import Form from "./shared/form";

import { QRCodeSVG } from "qrcode.react";

export default function LoginForm() {
  return (
    <div className="bg-[#181A21] flex gap-10 pt-8 pb-5 px-7">
      {/* Login Form */}
      <Form />

      {/* QR Code generator */}
      <aside>
        <div className="flex flex-col">
          <label className="uppercase text-[12px] tracking-wide text-[#1999ff]">
            Or sign in with QR
          </label>
          <div className="flex justify-center items-center bg-white rounded-lg p-3">
            <QRCodeSVG value="https://reactjs.org/" size={170} />
          </div>
        </div>
        <div className="max-w-[200px] text-center mx-auto mt-2">
          <label className="block text-[12px] text-[#afafaf] leading-4 text-center">
            Use the{" "}
            <a
              href="https://store.steampowered.com/mobile"
              target="_blank"
              className="underline"
            >
              Steam Mobile App
            </a>{" "}
            to sign in via QR code
          </label>
        </div>
      </aside>
    </div>
  );
}
