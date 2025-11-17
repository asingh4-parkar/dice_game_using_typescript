type NumberProps = {
    selected : number | null;
    onSelect: (num : number) => void;

}

function NumberSelector({selected, onSelect} : NumberProps) {
    return (
        <div className="flex gap-4 justify-center mt-4">
            {[1,2,3,4,5,6].map(num => (
                <button key = {num} onClick={() => onSelect(num)} 
                className={`px-4 py-2 rounded border text-lg font-semibold transition ${selected === num ? "bg-blue-700 text-white ":"bg-gray-200 hover:bg-gray-300 "}`}
                >{num}</button>
            ))}
        </div>
    );

};

export default NumberSelector;