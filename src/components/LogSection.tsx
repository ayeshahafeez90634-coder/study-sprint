import type { LogItem } from "../pages/Home";

interface LogSectionProps {
  logs: LogItem[];
}

function LogSection({ logs }: LogSectionProps) {

  return (

    <section className="log-section">


      <div className="log-header">

        <h2>
          Today's Log
        </h2>

        <span>
          {logs.length} Session(s)
        </span>

      </div>




      {
        logs.length === 0 ? (

          <div className="empty-log">

            <h3>
              No sessions yet 🚀
            </h3>

            <p>
              Complete your first sprint and
              your progress will appear here.
            </p>

          </div>


        ) : (


          logs.map((log)=>(

            <div
              className="log-row"
              key={log.id}
            >

              <div>

                <h4>
                  {log.title}
                </h4>


                <p>
                  {log.time} • {log.minutes} min
                </p>


              </div>



              <span className="status completed">

                {log.status}

              </span>


            </div>

          ))


        )
      }


    </section>

  );

}


export default LogSection;