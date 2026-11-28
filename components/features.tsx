export default function Features() {
    return(
        <>
         <div className="container2 bg-subtle-secondary">

  {/* THESE ARE THE FIRST ROW CARDS */}
  <center>
    <h3 style={{ fontWeight: "bold", fontSize: "30px", paddingTop: "50px" }}>
      Everything your team needs
    </h3>
    <p style={{ fontWeight: 100, color: "gray" }}>
      Simple tools that stay out of your way.
    </p>
  </center>

  <div className="d-flex justify-content-center" style={{ marginTop: "50px" }}>

    <div className="card bg-2 hover-lift border" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "rgb(70, 82, 162)",
        backgroundColor: "rgb(197, 212, 237)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-check2-square" viewBox="0 0 16 16" style={{ display: "flex", justifyContent: "center" }}>
          <path d="M3 14.5A1.5 1.5 0 0 1 1.5 13V3A1.5 1.5 0 0 1 3 1.5h8a.5.5 0 0 1 0 1H3a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V8a.5.5 0 0 1 1 0v5a1.5 1.5 0 0 1-1.5 1.5z"/>
          <path d="m8.354 10.354 7-7a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Smart tasks</h4>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>
          Break big goals into steps, set owners and due dates in seconds.
        </p>
      </div>
    </div>


    <div className="card bg-2 hover-lift" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "green",
        backgroundColor: "rgb(203, 242, 227)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-people" viewBox="0 0 16 16">
          <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Team spaces</h4>
        <p className="card-text" style={{ color: "gray", fontSize: "15px" }}>
          Give every project its own space with comments and file sharing.
        </p>
      </div>
    </div>


    <div className="card bg-2 hover-lift" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "rgb(80, 56, 13)",
        backgroundColor: "rgb(239, 233, 144)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-calendar2-event" viewBox="0 0 16 16">
          <path d="M11 7.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5z"/>
          <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
          <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Timeline view</h4>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>
          See every deadline on one calendar and spot clashes early.
        </p>
      </div>
    </div>

  </div>


  {/* THESE ARE THE SECOND ROW CARDS */} 

  <div className="d-flex justify-content-center" style={{ marginTop: "30px", paddingBottom: "70px" }}>

    <div className="card bg-2 hover-lift" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "rgb(19, 84, 92)",
        backgroundColor: "rgb(177, 230, 238)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-graph-up-arrow" viewBox="0 0 16 16">
          <path fillRule="evenodd" d="M0 0h1v15h15v1H0zm10 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V4.9l-3.613 4.417a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61L13.445 4H10.5a.5.5 0 0 1-.5-.5"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Live progress</h4>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>
          Track how close each project is to done.
        </p>
      </div>

      <div
        className="progress bg-subtle-secondary"
        role="progressbar"
        aria-label="Basic example"
        aria-valuenow={60}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          height: "7px",
          width: "80%",
          marginLeft: "20px",
          marginBottom: "20px"
        }}
      >
        <div className="progress-bar w-75"></div>
      </div>
    </div>


    <div className="card bg-2 hover-lift" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "red",
        backgroundColor: "rgb(246, 200, 200)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-bell" viewBox="0 0 16 16">
          <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Gentle reminders</h4>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>
          Nudges that arrive when they help, never when they distract.
        </p>
      </div>
    </div>


    <div className="card bg-2 hover-lift" style={{ width: "25rem", marginRight: "30px" }}>

      <div style={{
        height: "40px",
        width: "40px",
        color: "black",
        backgroundColor: "rgb(215, 212, 212)",
        marginTop: "20px",
        marginLeft: "20px",
        borderRadius: "5px",
        paddingLeft: "7px",
        paddingTop: "7px"
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-shield-lock" viewBox="0 0 16 16">
          <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56"/>
          <path d="M9.5 6.5a1.5 1.5 0 0 1-1 1.415l.385 1.99a.5.5 0 0 1-.491.595h-.788a.5.5 0 0 1-.49-.595l.384-1.99a1.5 1.5 0 1 1 2-1.415"/>
        </svg>
      </div>

      <div className="card-body">
        <h4 className="card-title">Secure by default</h4>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>
          Encrypted storage and role-based access for every workspace.
        </p>
      </div>
    </div>

  </div>
</div>
        </>
    )
}