type HeaderProps = {
    onHomeClick: () => void;
    title: string;
};

function Header({ onHomeClick, title }: HeaderProps) {
    return (
        <div className="w-full flex justify-between items-center bg-white/30 backdrop-blur-md p-4 rounded-xl shadow-lg mb-6">
            <h1 className="text-3xl font-extrabold text-purple-700">{title}</h1>
            <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full transition-transform transform hover:scale-110"onClick={onHomeClick}>Home</button>
        </div>
    );
}

export default Header;