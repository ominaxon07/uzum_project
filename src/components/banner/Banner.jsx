import { DATA } from '../../mock'

const Banner = () => {
  return (
    <div className='w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 px-4 sm:px-10 lg:px-[100px] py-[20px]'>
      {DATA.map(item => (
        <div className='border border-red-400 rounded-3xl overflow-hidden cursor-pointer hover:shadow-lg transition' key={item.id}>
          
          <img
            className='w-full h-[200px] object-cover'
            src={item.url
              ? item.url[0]
              : "https://cdn.pixabay.com/photo/2017/05/11/16/40/emojis-2304720_1280.png"
            }
            alt={item.title}
          />
          <div className='px-3 py-2'>
            <h2 className='text-[13px] font-medium line-clamp-2 min-h-[40px]'>{item.title}</h2>
            <b className='block text-[15px] mt-1'>{item.price.toLocaleString()} so'm</b>
            <mark className='text-[10px] font-bold px-2 py-0.5 rounded mt-1 bg-[#FFC633] uppercase'>
              {item.model}
            </mark>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Banner