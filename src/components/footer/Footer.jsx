import React from "react";
import { FaInstagram, FaTelegram, FaYoutube, FaFacebook } from "react-icons/fa";
import { AiFillApple } from "react-icons/ai";
import { IoLogoGooglePlaystore } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-10 pb-5 mt-10 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="font-bold text-[16px] mb-4 text-black">
              Biz haqimizda
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Topshirish punktlari
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Vakansiyalar
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[16px] mb-4 text-black">
              Foydalanuvchilarga
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Biz bilan bog'lanish
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Savol-Javob
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[16px] mb-4 text-black">
              Tadbirkorlarga
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Uzumda soting
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-black text-[14px]"
                >
                  Sotuvchi kabinetiga kirish
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[16px] mb-4 text-black">
              Ilovani yuklab olish
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="flex items-center gap-2 text-[14px] font-medium transition"
              >
                <AiFillApple className="text-2xl" /> AppStore
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-[14px] font-medium transition"
              >
                <IoLogoGooglePlaystore className="text-xl text-green-500" />{" "}
                Google Play
              </a>
            </div>

            <h4 className="font-bold text-[16px] mb-4 text-black">
              Uzum ijtimoiy tarmoqlarda
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-2xl text-pink-600 hover:opacity-80 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="text-2xl text-blue-500 hover:opacity-80 transition"
              >
                <FaTelegram />
              </a>
              <a
                href="#"
                className="text-2xl text-red-600 hover:opacity-80 transition"
              >
                <FaYoutube />
              </a>
              <a
                href="#"
                className="text-2xl text-blue-800 hover:opacity-80 transition"
              >
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-5">
            <a
              href="#"
              className="text-[14px] font-bold text-black hover:underline"
            >
              Maxfiylik kelishuvi
            </a>
            <a
              href="#"
              className="text-[14px] font-bold text-black hover:underline"
            >
              Foydalanuvchi kelishuvi
            </a>
          </div>
          <p className="text-[12px] text-gray-400">
            «2024© XK MCHJ «UZUM MARKET». STIR 309376127. Barcha huquqlar
            himoyalangan»
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
