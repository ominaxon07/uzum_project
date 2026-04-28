import React from "react";
import {
  BiCollection,
  BiSearch,
  BiUser,
  BiHeart,
  BiShoppingBag,
} from "react-icons/bi";
import logo from "../../assets/Logo.png";

const Navbar = () => {
  return (
    <header className="pt-5 pb-5 mb-[60px]">
      <div className="max-w-[1200px] w-full mx-auto px-5">
        <div className="flex items-center flex-wrap md:flex-nowrap">
          <div className="flex items-center justify-between w-full md:w-auto mb-[10px] md:mb-0">
            <a className="mr-5" href="/">
              <img className="w-[170px] md:w-auto" src={logo} alt="Logo" />
            </a>
            <button className="flex items-center gap-[10px] px-5 py-[10px] border-none rounded-[5px] bg-[#e5e5ff] text-[#7f4dff]">
              <BiCollection className="text-[20px]" />
              <span>Katalog</span>
            </button>
          </div>
          <div className="flex flex-1 h-10 border border-gray-400 rounded-[5px] overflow-hidden">
            <input
              className="flex-1 border-none text-indent-[10px] outline-none px-3"
              type="text"
              placeholder="Maxsulotlar va turkumlar izlash"
            />
            <button className="w-[60px] flex items-center justify-center bg-gray-100 border-none">
              <BiSearch className="text-[20px]" />
            </button>
          </div>
          <ul className="flex list-none gap-5 ml-5 fixed bottom-0 left-0 w-full bg-white md:bg-transparent md:static md:w-auto justify-evenly items-center h-[50px] md:h-auto border-t md:border-none z-50">
            <li>
              <a
                href="#"
                className="no-underline flex items-center gap-[10px] text-[16px] md:text-[20px] color-black text-black"
              >
                <BiUser />
                <span className="hidden md:inline">Kirish</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="no-underline flex items-center gap-[10px] text-[16px] md:text-[20px] color-black text-black"
              >
                <BiHeart />
                <span className="hidden md:inline">Saralanganlar</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="no-underline flex items-center gap-[10px] text-[16px] md:text-[20px] color-black text-black"
              >
                <BiShoppingBag />
                <span className="hidden md:inline">Savat</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="hidden lg:block mt-5">
          <ul className="list-none flex justify-between">
            {[
              "Hafta tovarlari",
              "Elektronika",
              "Maishiy texnika",
              "Kiyim",
              "Poyabzallar",
              "Aksesuarlar",
              "Go'zallik va parvarish",
              "Salomatlik",
              "Uy ro'zg'or buyumlari",
              "Yana",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="no-underline text-gray-500 hover:text-black transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
