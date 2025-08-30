import { useEffect, useState } from 'react';
import './App.css';
function Game() {
  const[loading , setLoading]  =useState(true);
  const [bosses , setBosses] = useState([]);
  const [click , setClick] = useState([]);
  const [score, setScore] = useState(0);
   const [highScore, setHighScore] = useState(0);
   function Shuffle(array){
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--){
        const j = Math.floor(Math.random()* (i + 1));
        [newArray[i] ,newArray[j]]= [newArray[j], newArray[i]];
     }
     return newArray;
   }
  const getBosses = async ()=> {
    try {
      const response = await fetch('https://eldenring.fanapis.com/api/bosses');
      const json = await response.json();
      setBosses(
  json.data.filter(
    boss =>
      boss.name !== "Alecto, Black Knife Ringleader" &&
      boss.name !== "Abductor Virgins" &&
      boss.name !== "Beast of Farum Azula"
  )
);
    } catch (error){
      alert('error');
    }finally{
      setLoading(false);
    };
  };
const totalBosses = bosses.length - 1;

  const handleClick =(id) => {
    if(click.includes(id)){
      setClick([]);
      setScore(0);
      setBosses(Shuffle(bosses));
  } else{
    const newScore = score + 1;
    setClick([...click , id]);
    setScore(newScore);
    setBosses(Shuffle(bosses));

    if (newScore > highScore) {
        setHighScore(newScore);
      }


    if(newScore === totalBosses){
    alert("🎉 you beat the game");
    setScore(0);
    setClick([]);
      }
   }
};
   useEffect(() => {
      getBosses();
    },[])
  return (
  <>
      <p className='score'>Score: {score} | High Score: {highScore}</p>
      <div className="card-grid">
        {bosses.map((boss) => (
          <div
            key={boss.id}
            onClick={() => handleClick(boss.id)}
            className="card"
          >
            <img src={boss.image} alt={boss.name}></img>
            <p>{boss.name}</p>
          </div>
        ))}
      </div>
    </>
  );
}


export default Game
