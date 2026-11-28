export default function Contact() {
    return(
        <>
       <div
  className="container5 bg-3"
  style={{ paddingTop: "50px", paddingBottom: "50px" }}
>
  <div
    className="box bg-2"
    style={{
      width: "45vw",
      paddingTop: "50px",
      paddingBottom: "50px",
      marginLeft: "26%",
      borderRadius: "5px",
      border:"1px solid Black"
    }}
  >
    <center>
      <h2>Talk to us</h2>
      <p style={{color:"gray"}}>We reply within one working day.</p>
    </center>

    <div>
      <div style={{ paddingLeft: "30px" }}>

        <div className="container d-flex gap-4 m-4">
          <div
            className="d-flex flex-column"
            style={{ marginRight: "25px" }}
          >
            <span>Name</span>
            <input
              type="text"
              className="bg-2 border rounded-5"
              style={{
                height: "35px",
                width: "18vw",
                padding: "10px",
              }}
            />
          </div>

          <div className="input-group d-flex flex-column">
            <div>Email</div>
            <input
              type="email"
              className="bg-2 border rounded-5"
              style={{
                height: "35px",
                width: "18vw",
                padding: "10px",
              }}
            />
          </div>
        </div>

        <div>
          <label style={{ paddingTop: "10px", paddingBottom: "10px" }}>
            Topic
          </label>
          <br />

          <div>
            <select
              className="bg-2"
              style={{
                height: "35px",
                width: "40vw",
                border: "1px solid grey",
                borderRadius: "5px",
                color: "grey",
              }}
            >
              <option value="Choose">Choose..</option>
              <option value="sales">Sales</option>
              <option value="support">Support</option>
              <option value="partnership">Partnership</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label
            htmlFor="exampleFormControlTextarea2"
            className="form-label"
            style={{ paddingTop: "20px" }}
          >
            Message
          </label>
          <textarea
            className="form-control bg-2"
            id="exampleFormControlTextarea2"
            rows={4}
            style={{ width: "40vw" }}
          />
        </div>

        <div style={{ paddingTop: "20px", paddingBottom: "20px" }}>
          <input type="checkbox" />
          <span>I agree to be contacted about my request.</span>
        </div>
      </div>

      <div>
        <center>
          <button
            style={{
              width: "40vw",
              marginRight: "15px",
              height: "45px",
              border: "1px solid rgb(4, 107, 242)",
              borderRadius: "5px",
              backgroundColor: "rgb(4, 107, 242)",
            }}
          >
            Send message
          </button>
        </center>
      </div>
    </div>
  </div>
</div>
        </>
    )
}