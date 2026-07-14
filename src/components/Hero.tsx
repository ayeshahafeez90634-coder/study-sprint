import { useEffect, useState } from "react";
import TimerBoard from "./TimerBoard";

interface HeroProps {
  onComplete: (title: string, minutes: number) => void;
}

function Hero({ onComplete }: HeroProps) {
  const durations = [
    {
      name: "Sprint",
      minutes: 25,
    },
    {
      name: "Deep",
      minutes: 50,
    },
    {
      name: "Short Break",
      minutes: 5,
    },
  ];

  const [selected, setSelected] = useState(0);

  const [seconds, setSeconds] = useState(
    durations[0].minutes * 60
  );

  const [running, setRunning] = useState(false);


  useEffect(() => {

    if (!running) return;


    const interval = setInterval(() => {

      setSeconds((prev) => {

        if (prev <= 1) {

          clearInterval(interval);

          setRunning(false);


          onComplete(
            durations[selected].name,
            durations[selected].minutes
          );


          return 0;
        }


        return prev - 1;

      });

    },1000);



    return () => clearInterval(interval);


  }, [running, selected, onComplete]);




  function changeDuration(index:number){

    if(running) return;


    setSelected(index);

    setSeconds(
      durations[index].minutes * 60
    );

  }




  function resetTimer(){

    setRunning(false);

    setSeconds(
      durations[selected].minutes * 60
    );

  }




  const totalSeconds =
    durations[selected].minutes * 60;



  const progress = Math.round(
    ((totalSeconds - seconds) / totalSeconds) * 100
  );



  const complete = seconds === 0;



  return (

    <section className="hero-card">


      <h1>

        {
          complete
          ? "Sprint Complete 🎉"
          : running
          ? "In Progress"
          : "Ready When You Are"
        }

      </h1>



      <p>

        {durations[selected].name} •{" "}

        {durations[selected].minutes} Minutes

      </p>




      <TimerBoard seconds={seconds} />




      <div className="progress-container">


        <div className="progress-bar">


          <div

            className="progress-fill"

            style={{
              width:`${progress}%`
            }}

          />


        </div>


        <span>

          {progress}% Complete

        </span>


      </div>





      <div className="duration-buttons">


        {
          durations.map((item,index)=>(


            <button

              key={item.name}

              disabled={running}

              onClick={() => changeDuration(index)}

              className={
                selected === index
                ? "active-duration"
                : ""
              }

            >

              {item.name} • {item.minutes}m


            </button>


          ))
        }


      </div>





      <div className="action-buttons">


        <button

          className="start-btn"

          disabled={complete}

          onClick={() => setRunning(!running)}

        >

          {
            running
            ? "Pause"
            : seconds === totalSeconds
            ? "Start Sprint"
            : "Resume"
          }


        </button>




        <button

          className="reset-btn"

          onClick={resetTimer}

        >

          Reset


        </button>


      </div>


    </section>

  );

}


export default Hero;