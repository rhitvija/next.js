export default function Pricing() {
    return(
        <>
         <div className="container3 bg-2">
  <center style={{ paddingTop: "70px" }}>
    <h3 style={{ fontWeight: "bold" }}>Simple, honest pricing</h3>
    <p style={{ color: "grey" }}>Start free. Upgrade when your team grows.</p>
  </center>

  <div className="d-flex justify-content-center" style={{ marginTop: "30px", paddingBottom: "70px" }}>

    {/* FIRST CARD */}

    <div className="card bg-2" style={{ width: "22rem", marginRight: "30px" }}>
      <div className="card-body">
        <h4 className="card-title">Starter</h4>

        <div>
          <h1 style={{ fontWeight: "bold" }}>$0</h1>
          <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>per month</p>
        </div>

        <div >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Up to 3 projects</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>5 team members</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Basic reminders</span>
        </div>

        <button style={{ marginTop: "107px", border: "1px solid rgb(4, 107, 242)", borderRadius: "5px", height: "35px", width: "20vw" }} className="b bg-2">
          Choose Starter
        </button>
      </div>
    </div>


    {/* SECOND CARD */}

    <div className="card border-primary bg-2" style={{ width: "22rem", marginRight: "30px" }}>
      <div className="card-body">

        <center style={{ marginTop: "0px", backgroundColor: "rgb(4, 107, 242)", width: "18vw", height: "4vh" }}>
          <h6>Most Popular</h6>
        </center>

        <h4 className="card-title">Pro</h4>
        <h1 style={{ fontWeight: "bold" }}>$12</h1>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>per user/month</p>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Unlimited projects</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Timeline and calendar</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>AI task summaries</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Priority support</span>
        </div>

        <button className="button" style={{ backgroundColor: "rgb(4, 107, 242)", border: "1px solid rgb(4, 107, 242)", height: "35px", borderRadius: "5px", marginTop: "35px", width: "20vw" }}>
          Choose Pro
        </button>
      </div>
    </div>


    {/* THIRD CARD */}

    <div className="card bg-2" style={{ width: "22rem", marginRight: "30px" }}>
      <div className="card-body">

        <h4 className="card-title">Business</h4>
        <h1 style={{ fontWeight: "bold" }}>$29</h1>
        <p className="card-text" style={{ fontSize: "15px", color: "grey" }}>per user/month</p>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Everything in Pro</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Single sign-on</span>
        </div>

        <div>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16" style={{ color: "rgb(37, 123, 83)" }}>
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
          </svg>
          <span style={{padding:"10px"}}>Audit logs</span>
        </div>

        <button style={{ marginTop: "90px", border: "1px solid rgb(4, 107, 242)", borderRadius: "5px", height: "35px", width: "20vw" }} className="b bg-2">
          Choose Business
        </button>

      </div>
    </div>

  </div>
</div>
        </>
    )
}