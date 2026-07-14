import { useEffect, useState } from "react";


function useTimer() {

  const [seconds, setSeconds] = useState(25 * 60);

  const [running, setRunning] = useState(false);


  useEffect(() => {

    let interval: number | undefined;


    if (running) {

      interval = window.setInterval(() => {

        setSeconds((prev) => {

          if (prev <= 0) {

            setRunning(false);
            return 25 * 60;

          }

          return prev - 1;

        });

      }, 1000);

    }


    return () => {

      if (interval) {
        clearInterval(interval);
      }

    };


  }, [running]);


  function start() {
    setRunning(true);
  }


  function pause() {
    setRunning(false);
  }


  function reset() {

    setRunning(false);
    setSeconds(25 * 60);

  }


  const minutes = Math.floor(seconds / 60);

  const secs = seconds % 60;


  return {

    minutes,
    seconds: secs,

    running,

    start,
    pause,
    reset

  };

}


export default useTimer;