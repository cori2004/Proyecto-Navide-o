import { useState } from "react";
import "./styles.css";
import EstadoNavidad from "./EstadoNavidad";

function Principal() {
  const [pagina, setPagina] = useState(1);

  return (
    <div className="padre">
      <div className="titulos">
        <h2>Sitio Navideño</h2>
      </div>

      <div className="menu">
        <button onClick={() => setPagina(1)}>Inicio</button>
        <button onClick={() => setPagina(2)}>Carrusel</button>
        <button onClick={() => setPagina(3)}>Grilla 6</button>
        <button onClick={() => setPagina(4)}>Estados</button>
        <button onClick={() => setPagina(5)}>Contador</button>
      </div>

      <div className="contenido">
        {pagina === 1 && (
          <div className="inicio-navidad">
            <h3>Bienvenida Navideña</h3>
            <div className="Tarjetas">
              <div className="t1"><h1>Santa Claus</h1></div>
              <div className="t2"><h1>El Grinch</h1></div>
              <div className="t3">Trae regalos a los niños</div>
              <div className="t4">Roba los regalos de la navidad</div>
              <div className="t5">
                <img
                  src="https://static.wikia.nocookie.net/christmas-wiki/images/2/21/How-old-is-santa-6500cdaec0818.jpg/revision/latest?cb=20240708135338"
                  alt="Santa Claus"
                />
              </div>
              <div className="t6">
                <img
                  src="https://media.revistagq.com/photos/6943c0a584bae09c82516e77/4:3/w_1112,h_834,c_limit/Screen-Shot-2020-12-16-at-7.02.57-PM.png"
                  alt="El Grinch"
                />
              </div>
            </div>
          </div>
        )}

        {pagina === 2 && (
          <div>
            <h3>Carrusel Bootstrap</h3>
            <div
              id="carouselMultiple"
              className="carousel slide"
              data-bs-ends="stop"
              style={{
                "--bs-carousel-items": 3,
                "--bs-carousel-items-gap": "1rem",
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <button
                    className="btn-icon btn-sm"
                    type="button"
                    data-bs-target="#carouselMultiple"
                    data-bs-slide="prev"
                    style={{ "--bs-carousel-control-icon-width": "1rem" }}
                  >
                    <span className="carousel-icon-prev" aria-hidden="true" />
                    <span className="visually-hidden">Previous</span>
                  </button>
                  <button
                    className="btn-icon btn-sm"
                    type="button"
                    data-bs-target="#carouselMultiple"
                    data-bs-slide="next"
                    style={{ "--bs-carousel-control-icon-width": "1rem" }}
                  >
                    <span className="carousel-icon-next" aria-hidden="true" />
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>
              </div>

              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="https://static.nationalgeographicla.com/files/styles/image_3200/public/nationalgeographic2172839bx.webp?w=1600&h=900"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://i.blogs.es/adc3a1/lomo_relleno/450_1000.jpg"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp5tJ73aab0rFPzTCIb3OXw64jwT3Cf6SKctSBDQjkjeKp43YToxjFS-iV&s=10"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS47pMW6vxZzhWtUA1m4R56c5t8qX3cOKtP8tyBQxWcgf1fGdBd6oFXOX4&s=10"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI9YdnN2v9-OWGRwsxR_QuAxn9rDgwAr0_DMfIaF5pTFzih2IEWr6HBL0&s=10"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqx4W1N1PwFvYdK6LCx-_-VyzvDaCe5kxQFoBmWiZH75QG0Q2K2ib1Og8&s=10"
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="https://media.istockphoto.com/id/1345495900/es/foto/brindis-familiar-en-la-cena-de-navidad-en-casa.jpg?s=612x612&w=0&k=20&c=ztZfc-Wnp0Z23YZbiH-RNiX1avYBXaLGxBHjqxiNTUw="
                    className="d-block w-100 rounded-5"
                    alt="..."
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {pagina === 3 && (
          <div>
            <h3>Grilla de 6 espacios</h3>
            <div className="grilla-seis">
              <div className="img1">
                <img
                  src="https://ecuskids.com/cdn/shop/articles/navidad_familia_blog_01_kids_8c56c3e2-a146-4ec1-a7e2-63fbfbbc0a89.jpg?v=1739796048&width=2048"
                  alt=""
                />
              </div>
              <div className="img2">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSuqR06DaZ61YVkTxb7y20Kg8CiUVR60IK8E5TGUomNaZALvXC1k1tF14&s=10"
                  alt=""
                />
              </div>
              <div className="img3">
                <img
                  src="https://static.nationalgeographicla.com/files/styles/image_3200/public/navidad.webp?w=1600&h=1276"
                  alt=""
                />
              </div>
              <div className="img4">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqsbRKfVZV4Bt88GzRjM89pp-4ErSc2uACzheScm6R1ILgKqSY9FjtPD61&s=10"
                  alt=""
                />
              </div>
              <div className="img5">
                <img
                  src="https://sostenibilidad.com/content/dam/sostenibilidad/media/567458/navidades-mas-solidarias.jpg"
                  alt=""
                />
              </div>
              <div className="img6">
                <img
                  src="https://images.unsplash.com/photo-1765911524694-9903950a52ae?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                  alt=""
                />
              </div>
            </div>
          </div>
        )}

        {pagina === 4 && (
          <div>
            <h3>Página 4 - Estados</h3>
            <EstadoNavidad />
          </div>
        )}

        {pagina === 5 && (
          <div className="contador-navidad">
    <h3>Cuenta Regresiva para Navidad</h3>
    <div className="caja">
      {(() => {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        let navidad = new Date(hoy.getFullYear(), 11, 25); // 11 = diciembre en JS
        navidad.setHours(0, 0, 0, 0);

        // Si ya pasó el 25 de diciembre este año, apunta a la Navidad del próximo año
        if (hoy > navidad) {
          navidad = new Date(hoy.getFullYear() + 1, 11, 25);
          navidad.setHours(0, 0, 0, 0);
        }

        const msPorDia = 1000 * 60 * 60 * 24;
        const diasFaltantes = Math.round((navidad - hoy) / msPorDia);

        if (diasFaltantes === 0) {
          return <p className="dias-numero">¡Hoy es Navidad! 🎄</p>;
        }

        return (
          <p className="dias-numero">
            Faltan <strong>{diasFaltantes}</strong>{" "}
            {diasFaltantes === 1 ? "día" : "días"} para Navidad
          </p>
        );
      })()}
    </div>
  </div>
        )}
      </div>

      <div className="redes">
        <h4>Redes Sociales</h4>
        <div className="caja">
          <p>Facebook</p>
          <p>Instagram</p>
          <p>TikTok</p>
        </div>
      </div>

      <div className="footer">Josue Natanael Cori Cori</div>
    </div>
  );
}

export default Principal;