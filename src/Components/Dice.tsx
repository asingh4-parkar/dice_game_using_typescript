type DiceProps = {
    face : number | null;

}
function Dice ({face} : DiceProps)  {
    return(
        <div className="mt-6">{face ? (<img src={`/dice-${face}.png`} alt={`Dice ${face}`} className="w-24 h-24 mx-auto"/>):(<p className="text-gray-500 border rounded bg-gray-300 text-lg">Roll The Dice For Fun</p>)}
        </div>
    );
};

export default Dice;