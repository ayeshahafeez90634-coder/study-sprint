interface LogRowProps {

  title: string;

  time: string;

  duration: string;

  status: "Completed" | "Skipped";

}

function LogRow({

  title,

  time,

  duration,

  status

}: LogRowProps) {

  return (

    <div className="log-row">

      <div>

        <h4>{title}</h4>

        <p>

          {time} • {duration}

        </p>

      </div>

      <span

        className={
          status === "Completed"
            ? "completed"
            : "skipped"
        }

      >

        {status}

      </span>

    </div>

  );

}

export default LogRow;