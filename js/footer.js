// footer.js

// footer.js

document.addEventListener("DOMContentLoaded", function () {
  const footerHtml = `
    <footer class="footer text-center" style="background-color: #2c3e50; color: white; padding: 40px 0;">
      <div class="container">
        <div class="row">
          <div class="col-lg-4 mb-5 mb-lg-0">
            <h4 class="text-uppercase mb-4" style="font-weight: 700; font-size: 1.3rem;">CRIADORES</h4>
            <p class="lead mb-0" style="font-size: 1rem;">
              <a href="mailto:ricardo.queiros@gmail.com" style="color: white; text-decoration: none;">Ricardo Queirós</a><br>
              <a href="mailto:filipeportela@iotech.pt" style="color: white; text-decoration: none;">Filipe Portela</a>
            </p>
          </div>
          <div class="col-lg-4 mb-5 mb-lg-0">
            <h4 class="text-uppercase mb-4" style="font-weight: 700; font-size: 1.3rem;">PRESENÇA DIGITAL</h4>
            <div>
              <a href="#" class="btn btn-outline-light btn-social mx-1" style="border: 2px solid white; width: 45px; height: 45px; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px;"><i class="fab fa-fw fa-facebook-f"></i></a>
              <a href="#" class="btn btn-outline-light btn-social mx-1" style="border: 2px solid white; width: 45px; height: 45px; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px;"><i class="fab fa-fw fa-twitter"></i></a>
              <a href="#" class="btn btn-outline-light btn-social mx-1" style="border: 2px solid white; width: 45px; height: 45px; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px;"><i class="fab fa-fw fa-linkedin-in"></i></a>
              <a href="#" class="btn btn-outline-light btn-social mx-1" style="border: 2px solid white; width: 45px; height: 45px; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px;"><i class="fas fa-fw fa-cog"></i></a>
            </div>
          </div>
          <div class="col-lg-4">
            <h4 class="text-uppercase mb-4" style="font-weight: 700; font-size: 1.3rem;">SOBRE O ANIMALEC</h4>
            <p class="lead mb-0" style="font-size: 0.95rem;">Animalec usa tema de Bootstrap com licença MIT, gratuito e criado por <a href="http://startbootstrap.com" target="_blank" style="color: white; text-decoration: underline;">StartBootstrap</a>.</p>
          </div>
        </div>
      </div>
    </footer>
  `;

  // Inserir o HTML no corpo do documento
  const footerContainer = document.getElementById("footerContainer");
  if (footerContainer) {
    footerContainer.innerHTML = footerHtml;
  }
});