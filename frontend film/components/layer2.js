class LayerDuaComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="about">
        <div class="about-content">
          <div class="section-title"><h2>Serie Terbaru</h2></div>
          <div class="grid-foto">
            <!-- Kartu 1 -->
            <div class="card-item">
              <div class="card-thumb">
                <span class="badge-eps">E8 END</span>
                <span class="badge-time">1:08:03</span>
                <img src="img/bag1/harry.jpg" alt="Human Vapor">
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
                <img src="./img/bag1/aqua.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/batvssuper.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/flash.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="img/bag1/iron.jpg" alt="Human Vapor">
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
                <img src="./img/bag1/joker.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/miles.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/poll.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="img/bag1/spider.jpg" alt="Human Vapor">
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
                <img src="./img/bag1/tokyo.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/trans.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/venom.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="img/bag1/wonder.jpg" alt="Human Vapor">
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
                <img src="./img/bag1/black.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/thor.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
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
                <img src="./img/bag1/hulk.jpg" alt="Agent Kim"> <!-- Ganti gambar jika ada -->
              </div>
              <div class="card-info">
                <h3>Agent Kim Reactivated (2026)</h3> <!-- Ganti judul -->
                <p class="quality">1080p, 720p & 480p</p>
                <p class="updated">diperbarui: 3 hari lalu</p>
              </div>
            </div>
            <!-- Anda bisa tambah Kartu 2, 3, 4 di sini seperti sebelumnya -->
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('layer-dua', LayerDuaComponent);
