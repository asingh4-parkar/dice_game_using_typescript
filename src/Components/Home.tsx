import { useState,useEffect } from 'react';
import image1 from '../assets/image-1.jpg';
import image2 from '../assets/image-2.jpg';
import image3 from '../assets/image-3.jpg';
type WelcomeProps = {
    start : () => void;
}

function Home({start} : WelcomeProps){
    const [current,setCurrent] = useState(0);
    const images = [image1,image2,image3];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 1500);
            return () => clearInterval(interval);
    },[])
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 via-orange-300 to-green-400">
            <div className=" flex flex-col bg-white/20 backdrop-blur-md rounded-3xl shadow-xl p-8 max-w-xl text-center border border-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-red-500 drop-shadow-lg mb-4 animate-pulse">Exciting Dice Game Inside</h1>
            <p className="text-xl md:text-2xl font-medium text-gray-500 mb-6 leading-relaxed"> Do you want to test your luck this is the fun way to do that so if you are ready then let's start </p>
            <button onClick={start} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-2 rounded-full shadow-lg transition-transform duration-300 ease-in-out transform hover:scale-110 my-2">Start Game</button>
            <div className='relative w-64 h-64 overflow-hidden rounded-xl shadow-lg mx-auto'>
                {images.map((img,index) =>(
                    <img key={index} src={img} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === current ? "opacity-100" : "opacity-0"}`}/>
                ))}

            </div>
        </div>
        </div>
    )
}
export default Home;