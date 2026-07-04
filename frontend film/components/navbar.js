class NavbarComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav class="navbar">
        <a href="#" class="navbar-logo">
          <img src="img/logo/one.jpg" alt="Logo">
          Phunk <span>Film !!!</span>
        </a>
        
      </nav>
    `;
  }
}
customElements.define('menu-navbar', NavbarComponent);
