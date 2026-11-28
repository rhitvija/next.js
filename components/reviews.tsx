export default function Reviews() {
    return(
        <>
<div className="container4 bg-3" style={{ paddingBottom: "50px" }}>
  <center>
    <h3 style={{ fontWeight: "bold", paddingTop: "70px", paddingBottom: "50px", fontSize: "30px" }}>
      Loved by busy teams
    </h3>
  </center>

  <div className="d-flex align-items-center justify-content-center">
    <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators" style={{ paddingBottom: "20px" }}>
        <button
          type="button"
          data-bs-target="#carouselExampleSlidesOnly"
          data-bs-slide-to="0"
          className="active w-2 rounded-0 border-0 bg-primary"
          aria-current="true"
          aria-label="Slide 1"
          style={{ height: "3px", width: "2.3vw" }}
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleSlidesOnly"
          data-bs-slide-to="1"
          className="w-2 rounded-0 border-0 bg-primary"
          aria-label="Slide 2"
          style={{ height: "3px", width: "2.3vw" }}
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleSlidesOnly"
          data-bs-slide-to="2"
          className="w-2 rounded-1 border-0 bg-primary"
          aria-label="Slide 3"
          style={{ height: "3px", width: "2.3vw" }}
        ></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className="d-flex flex-column justify-content-center align-items-center">
            <h5 style={{ fontSize: "23px", fontWeight: 100 }}>
              “We cut our weekly status meeting from an hour to ten minutes.”
            </h5>
            <p style={{ fontSize: "13px", color: "grey" }}>
              - Priya Patil, <i>Product Lead at Finvo</i>
            </p>
          </div>
        </div>

        <div className="carousel-item">
          <div className="d-flex flex-column justify-content-center align-items-center">
            <h5 style={{ fontSize: "23px", fontWeight: 100 }}>
              “The timeline view alone paid for the whole subscription.”
            </h5>
            <p style={{ fontSize: "13px", color: "grey" }}>
              - Rohan Desai, <i>Engineering Manager at Stackly</i>
            </p>
          </div>
        </div>

        <div className="carousel-item">
          <div className="d-flex flex-column justify-content-center align-items-center">
            <h5 style={{ fontSize: "23px", fontWeight: 100 }}>
              “Finally a tool my whole team opens without being told to.”
            </h5>
            <p style={{ fontSize: "13px", color: "grey" }}>
              - Ananya Rao, <i>Founder at Brightloom</i>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
        </>
    )
}