export default function Hero() {
    return(
        <>
        <div className="container1" style={{ height: "70vh" }}>
  <div className="d-flex justify-content-center align-items-center flex-column">
    <h1 style={{ fontWeight: "bolder", fontSize: "50px", marginTop: "120px" }}>new changes that</h1>

    <h1 style={{ fontWeight: "bolder", fontSize: "50px" }}>actually gets finished</h1>

    <p style={{ fontWeight: 100, fontSize: "large", paddingTop: "20px" }}>
      Nimbus brings tasks, deadlines and your team into one calm workspace,
    </p>

    <p style={{ fontWeight: 100, fontSize: "large" }}>
      so nothing slips through the cracks.
    </p>

    <span>
      <button className="bg-primary border rounded-5" style={{ height: "40px", width: "110px", fontSize: "large", marginRight: "10px" }}>Start free</button>

      <button className="bt" style={{ border: "1px solid rgb(66, 64, 64)", height: "40px", width: "150px", fontSize: "large",backgroundColor:"black", borderRadius: "5px", color: "lightgray", marginBottom: "5px" }}>See features</button>
    </span>
  </div>

  <div className="class d-flex justify-content-center gap-10" style={{ marginTop: "50px" }}>
    <div style={{ paddingRight: "100px" }}>
      <h3>12k+</h3>
      <p style={{ fontSize: "13px", paddingLeft: "7px" }}>Teams</p>
    </div>

    <div style={{ paddingRight: "100px" }}>
      <h3 style={{ paddingLeft: "20px" }}>4.9/5</h3>
      <p style={{ fontSize: "13px", paddingLeft: "9px" }}>Average Rating</p>
    </div>

    <div style={{ paddingRight: "100px" }}>
      <h3>99.9%</h3>
      <p style={{ fontSize: "13px", paddingLeft: "12px" }}>Uptime</p>
    </div>

    <div style={{ paddingRight: "100px" }}>
      <h3>24/7</h3>
      <p style={{ fontSize: "13px", paddingLeft: "7px" }}>Support</p>
    </div>
  </div>
</div>
        </>
    )
}