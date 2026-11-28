export default function Navbar() {
    return(<>
             <nav className="navbar md:navbar-expand bg-1">
  <div className="container-fluid">
    <div style={{marginLeft: "150px"}}>
         <svg xmlns="http://www.w3.org/2000/svg" width="30" height="27" fill="currentColor" className="bi bi-cloud-fill fg-emphasis-inverse bg-primary rounded-5" viewBox="0 0 16 16">
                <path d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"/>
            </svg>
    <a className="navbar-brand" href="#" style={{fontSize: "larger", fontWeight:"bold"}}>Nimbus</a>
    </div>
    <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" aria-hidden="true"></span>
    </button>
    <dialog className="drawer drawer-end" tabIndex={-1} id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
      <div className="drawer-body mb-2 md:mb-0">
        <ul className="nav navbar-nav me-auto" style={{marginLeft: "300px"}}>
          <li className="nav-item">
            <a className="nav-link" href="#">Features</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Pricing</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Reviews</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">FAQs</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Contact</a>
          </li>
        </ul>
        <button id="themeToggle" type="button" className="btn btn-secondary rounded-3 p-2 lh-1" aria-label="Toggle theme">
        <i id="themeIcon" className="bi bi-moon-stars fs-5"></i>
        </button>
        {/* <script>
  const html = document.documentElement;
  const icon = document.getElementById('themeIcon');

  function applyTheme(theme) {
    html.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    icon.className = theme === 'dark' ? 'bi bi-sun fs-5' : 'bi bi-moon-stars fs-5';
  }

  applyTheme(html.getAttribute('data-bs-theme'));

  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });
</script> */}
         <button className="w-7 bg-primary border rounded-5" style={{height: "35px", fontWeight: "100"}}>Get Started</button>
      </div>
    </dialog>
  </div>
</nav>
    </>)
}