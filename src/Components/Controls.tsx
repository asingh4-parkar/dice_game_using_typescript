type ControlProps = {
    onRoll: () => void;
    onReset: () => void;
    disabled: boolean;
}
function Controls({ onRoll, onReset, disabled}: ControlProps) {
    return (
        <div className="flex items-center justify-center gap-5 mt-6">
            <button onClick={onRoll} disabled = {disabled} className={`px-6 py-2 border rounded-full font-bold text-white ${disabled ? "bg-gray-500 cursor-not-allowed":"bg-green-700 hover:bg-green-900"}`}>
                Roll Dice
            </button>
            <button onClick={onReset} className="px-6 py-2 font-bold text-white bg-red-500 hover:bg-red-700 border rounded-full">
                Reset Game
            </button>
            
        </div>
    );
} 
export default Controls;