import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsPanel from "../components/StatsPanel";
import LogSection from "../components/LogSection";


export interface LogItem {
  id: number;
  title: string;
  minutes: number;
  status: "Completed";
  time: string;
}


function Home() {

  const [logs, setLogs] = useState<LogItem[]>(() => {

    const savedLogs = localStorage.getItem(
      "study-sprint-logs"
    );

    return savedLogs
      ? JSON.parse(savedLogs)
      : [];

  });



  useEffect(() => {

    localStorage.setItem(
      "study-sprint-logs",
      JSON.stringify(logs)
    );

  }, [logs]);




  function addLog(title: string, minutes: number) {

    const now = new Date();


    const newLog: LogItem = {

      id: Date.now(),

      title,

      minutes,

      status: "Completed",

      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),

    };


    setLogs((prev) => [
      newLog,
      ...prev
    ]);

  }




  function clearLogs() {

    setLogs([]);

    localStorage.removeItem(
      "study-sprint-logs"
    );

  }





  return (

    <div className="container">


      <Navbar />


      <div className="hero-grid">


        <Hero
          onComplete={addLog}
        />



        <StatsPanel
          logs={logs}
          clearLogs={clearLogs}
        />


      </div>



      <LogSection
        logs={logs}
      />


    </div>

  );

}


export default Home;