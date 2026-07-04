class LayerTigaComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="layer-tiga">
        <div class="layer-tiga-content">
          <div class="section-title"><h2>Rekomendasi Film Populer</h2></div>
          <div class="grid-foto">
            <!-- Kartu Film Layer 3 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">MOVIE</span>
                <span class="badge-time">2:15:40</span>
                <img src="img/bag2/avatar.jpg" alt="Film 1">
              </div>
              <div class="card-info">
                <h3>The Avengers Assemble (2026)</h3>
                <p class="quality">1080p & 720p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
            <!-- Kartu 1 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E8 END</span>
                <span class="badge-time">1:08:03</span>
                <img src="img/bag2/dragon.jpg" alt="Human Vapor">
              </div>
              <div class="card-info">
                <h3>Human Vapor H (2026)</h3>
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: kemarin</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/full.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/god.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/inception.jpeg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
            <!-- Kartu 1 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E8 END</span>
                <span class="badge-time">1:08:03</span>
                <img src="img/bag2/jhon.jpg" alt="Human Vapor">
              </div>
              <div class="card-info">
                <h3>Human Vapor H (2026)</h3>
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: kemarin</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/kenshin.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/moana.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/mortal.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
            <!-- Kartu 1 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E8 END</span>
                <span class="badge-time">1:08:03</span>
                <img src="img/bag2/open.jpg" alt="Human Vapor">
              </div>
              <div class="card-info">
                <h3>Human Vapor H (2026)</h3>
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: kemarin</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/spon.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/resident.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/war.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
            <!-- Kartu 1 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E8 END</span>
                <span class="badge-time">1:08:03</span>
                <img src="img/bag2/maze.jpg" alt="Human Vapor">
              </div>
              <div class="card-info">
                <h3>Human Vapor H (2026)</h3>
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: kemarin</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/final.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             <!-- KARTU 2 (TAMBAHAN BARU) -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E3/10</span>
                <span class="badge-time">1:07:54</span>
                <img src="./img/bag2/tom.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
             
            <!-- Anda bisa tambah Kartu lainnya di sini -->
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('layer-tiga', LayerTigaComponent);
