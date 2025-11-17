type ScoreProps = {
    score : number;
}

function ScoreBoard({score} : ScoreProps){

    return <h2 className="text-2xl font-bold mb-4">Score : {score}</h2>

}
export default ScoreBoard;