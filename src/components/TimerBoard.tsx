interface TimerBoardProps {
  seconds: number;
}


function pad(num:number){

  return String(num).padStart(2,"0");

}


function TimerBoard({seconds}:TimerBoardProps){

  const minutes = pad(Math.floor(seconds / 60));

  const sec = pad(seconds % 60);


  const time = `${minutes}:${sec}`;


  return (

    <div className="timer-board">

      {time.split("").map((char,index)=>(

        char === ":" ?

        <span key={index} className="colon">
          :
        </span>

        :

        <div 
          key={index}
          className="flap-digit"
        >
          {char}
        </div>

      ))}

    </div>

  );

}


export default TimerBoard;