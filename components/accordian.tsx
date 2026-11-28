export default function Accordian () {
    return(
        <>
 <div className="container5 bg-2">
    <center style={{paddingTop: "60px"}}>
      <h3>Questions, answered</h3>
    </center>
    <div style={{width: "50vw", marginLeft: "20%", marginTop: "40px", paddingBottom: "50px"}}>
      <div className="accordion">
  <details className="accordion-item" name="accordionExample" open>
    <summary className="accordion-header">
      Is there a free plan?
      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body">
       Yes. Starter is free forever for small teams. No card needed.
    </div>
  </details>
  <details className="accordion-item" name="accordionExample">
    <summary className="accordion-header">
      Can I switch plans later?
      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body">
      Any time. Upgrades apply immediately and downgrades start next billing cycle.
    </div>
  </details>
  <details className="accordion-item" name="accordionExample">
    <summary className="accordion-header">
       Do you offer student discounts?
      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body">
      Students and teachers get Pro free. Just sign up with your college email.
    </div>
  </details>
</div>
    </div>
  </div>
        </>
    )
}