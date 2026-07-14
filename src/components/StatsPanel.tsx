import type { LogItem } from "../pages/Home";


interface StatsPanelProps {

  logs: LogItem[];

  clearLogs: () => void;

}



function StatsPanel({
  logs,
  clearLogs
}: StatsPanelProps) {


  const totalMinutes = logs.reduce(
    (total, log) =>
      total + log.minutes,
    0
  );


  const sessions = logs.length;


  const completed = logs.filter(
    (log) =>
      log.status === "Completed"
  ).length;



  const percentage =
    sessions === 0
      ? 0
      : Math.round(
          (completed / sessions) * 100
        );



  return (

    <aside className="stats-panel">


      <div className="stats-card">


        <div className="stat-badge">

          <span>
            Today's Focus
          </span>

          <h2>
            {totalMinutes} min
          </h2>

        </div>



        <div className="stat-badge">

          <span>
            Sessions
          </span>

          <h2>
            {sessions}
          </h2>

        </div>



        <div className="stat-badge">

          <span>
            Completed
          </span>

          <h2>
            {percentage}%
          </h2>

        </div>


      </div>





      <div className="tip-card">


        <h3>
          💡 Focus Tip
        </h3>



        <p>
          Stay consistent. Small focused sessions
          create better results over time.
        </p>




        <button
          className="clear-btn"
          onClick={clearLogs}
        >
          Clear History
        </button>



      </div>


    </aside>

  );

}


export default StatsPanel;