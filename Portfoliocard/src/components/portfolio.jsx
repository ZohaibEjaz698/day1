

const portfolio = ({name,img,goal}) => {
  return (
    <>
    <div className="flex justify-center items-center flex-col bg-slate-900 w-[350px] h-[450px] rounded-4xl">
        <img src={img} className="w-[120px] h-[120px] rounded-full outline outline-2 outline-[#F7DF1E] mb-4" />
        <h2 className="text-xl font-bold text-white">{name}</h2>
        <p className="text-gray-400">Web Developer</p>
        <p className="text-white max-w-[280px] text-center text-md mt-4">{goal}</p>
        <button className="bg-[#F7DF1E] text-black font-bold py-1 px-6 rounded-lg transition-colors duration-300 hover:bg-black hover:text-white cursor-pointer mt-4">Hire Me</button>
        <div className="flex justify-center items-center gap-6 mt-4">
            <img src="./icon1.png" className="w-[25px] h-[25px]" />
            <img src="./icon2.png" className="w-[25px] h-[25px]" />
            <img src="./icon3.png" className="w-[25px] h-[25px]" />
            <img src="./icon4.png" className="w-[25px] h-[25px]" />
            <img src="./icon5.png" className="w-[25px] h-[25px]" />
        </div>
    </div>
    </>
  )
}

export default portfolio