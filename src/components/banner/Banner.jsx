import { DATA } from "../../mock";
import { BiHeart, BiBasket } from "react-icons/bi";

const Banner = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-5 py-[20px]">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {DATA.map((item) => (
          <div
            className="group border border-transparent hover:border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 bg-white flex flex-col"
            key={item.id}
          >
            <div className="relative w-full h-[220px] sm:h-[250px] md:h-[280px] bg-gray-50 overflow-hidden flex items-center justify-center">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={item.url && item.url[0]}
                alt={item.title}
              />
              <button className="absolute right-2 top-2 p-1.5 rounded-full bg-white/70 hover:bg-white text-gray-400 hover:text-red-500 transition-colors">
                <BiHeart className="text-[20px]" />
              </button>
            </div>

            <div className="p-3 flex flex-col flex-grow">
              <h2 className="text-[13px] sm:text-[14px] font-normal line-clamp-2 h-[40px] leading-tight text-gray-800 mb-2">
                {item.title}
              </h2>

              <mark className="inline-block w-fit text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded bg-[#ffff00] text-black mb-3">
                {item.model ? `${item.model} so'm/oyiga` : "3470 so'm/oyiga"}
              </mark>

              <div className="mt-auto flex justify-between items-end">
                <div className="flex flex-col">
                  <del className="text-[11px] text-gray-400">
                    {(item.price * 1.2).toLocaleString()} so'm
                  </del>
                  <b className="block text-[15px] sm:text-[17px] text-black font-bold">
                    {item.price ? item.price.toLocaleString() : 0} so'm
                  </b>
                </div>

                <button className="p-1.5 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors">
                  <BiBasket className="text-[20px] text-gray-700" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
