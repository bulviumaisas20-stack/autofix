import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <Link href="/" className="logo">
            <Image src="/assets/images/logo.png" width={128} height={63} alt="autofix home" />
          </Link>

          <nav className="navbar" data-navbar>
            <ul className="navbar-list">
              <li>
                <Link href="#" className="navbar-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#" className="navbar-link">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="navbar-link">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#" className="navbar-link">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#" className="navbar-link">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="#" className="btn btn-primary">
            <span className="span">Get a Quote</span>
            <span className="material-symbols-rounded">arrow_forward</span>
          </Link>

          <button className="nav-toggle-btn" aria-label="toggle menu" data-nav-toggler>
            <span className="nav-toggle-icon icon-1"></span>
            <span className="nav-toggle-icon icon-2"></span>
            <span className="nav-toggle-icon icon-3"></span>
          </button>
        </div>
      </header>

      <main>
        <article>
          {/* Hero Section */}
          <section
            className="hero has-bg-image"
            aria-label="home"
            style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}
          >
            <div className="container">
              <div className="hero-content">
                <p className="section-subtitle :dark">We have talented engineers & mechanics</p>
                <h1 className="h1 section-title">Auto Maintenance & Repair Service</h1>
                <p className="section-text">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse Excepteur sint occaecat cupidatat non
                  proident.
                </p>
                <Link href="#" className="btn">
                  <span className="span">Our Services</span>
                  <span className="material-symbols-rounded">arrow_forward</span>
                </Link>
              </div>

              <figure className="hero-banner" style={{ "--width": 1228, "--height": 789 } as React.CSSProperties}>
                <Image
                  src="/assets/images/hero-banner.png"
                  width={1228}
                  height={789}
                  alt="red motor vehicle"
                  className="move-anim"
                />
              </figure>
            </div>
          </section>

          {/* Service Section */}
          <section
            className="section service has-bg-image"
            aria-labelledby="service-label"
            style={{ backgroundImage: "url('/assets/images/service-bg.jpg')" }}
          >
            <div className="container">
              <p className="section-subtitle :light" id="service-label">
                Our services
              </p>
              <h2 className="h2 section-title">We Provide Great Services For your Vehicle</h2>

              <ul className="service-list">
                <li>
                  <div className="service-card">
                    <figure className="card-icon">
                      <Image
                        src="/assets/images/services-1.png"
                        width={110}
                        height={110}
                        loading="lazy"
                        alt="Engine Repair"
                      />
                    </figure>
                    <h3 className="h3 card-title">Engine Repair</h3>
                    <p className="card-text">Autem velaum iure reare aenderit rui in ea roluptate esse ruam moles</p>
                    <Link href="#" className="btn-link">
                      Read more
                    </Link>
                  </div>
                </li>

                <li>
                  <div className="service-card">
                    <figure className="card-icon">
                      <Image
                        src="/assets/images/services-2.png"
                        width={110}
                        height={110}
                        loading="lazy"
                        alt="Brake Repair"
                      />
                    </figure>
                    <h3 className="h3 card-title">Brake Repair</h3>
                    <p className="card-text">Autem velaum iure reare aenderit rui in ea roluptate esse ruam moles</p>
                    <Link href="#" className="btn-link">
                      Read more
                    </Link>
                  </div>
                </li>

                <li>
                  <div className="service-card">
                    <figure className="card-icon">
                      <Image
                        src="/assets/images/services-3.png"
                        width={110}
                        height={110}
                        loading="lazy"
                        alt="Tire Repair"
                      />
                    </figure>
                    <h3 className="h3 card-title">Tire Repair</h3>
                    <p className="card-text">Autem velaum iure reare aenderit rui in ea roluptate esse ruam moles</p>
                    <Link href="#" className="btn-link">
                      Read more
                    </Link>
                  </div>
                </li>

                <li>
                  <div className="service-card">
                    <figure className="card-icon">
                      <Image
                        src="/assets/images/services-4.png"
                        width={110}
                        height={110}
                        loading="lazy"
                        alt="Battery Repair"
                      />
                    </figure>
                    <h3 className="h3 card-title">Battery Repair</h3>
                    <p className="card-text">Autem velaum iure reare aenderit rui in ea roluptate esse ruam moles</p>
                    <Link href="#" className="btn-link">
                      Read more
                    </Link>
                  </div>
                </li>

                <li className="service-banner">
                  <Image
                    src="/assets/images/services-5.png"
                    width={646}
                    height={380}
                    loading="lazy"
                    alt="Red Car"
                    className="move-anim"
                  />
                </li>

                <li>
                  <div className="service-card">
                    <figure className="card-icon">
                      <Image
                        src="/assets/images/services-6.png"
                        width={110}
                        height={110}
                        loading="lazy"
                        alt="Steering Repair"
                      />
                    </figure>
                    <h3 className="h3 card-title">Steering Repair</h3>
                    <p className="card-text">Autem velaum iure reare aenderit rui in ea roluptate esse ruam moles</p>
                    <Link href="#" className="btn-link">
                      Read more
                    </Link>
                  </div>
                </li>
              </ul>

              <Link href="#" className="btn">
                <span className="span">View All Services</span>
                <span className="material-symbols-rounded">arrow_forward</span>
              </Link>
            </div>
          </section>

          {/* About Section */}
          <section className="section about has-before" aria-labelledby="about-label">
            <div className="container">
              <figure className="about-banner">
                <Image
                  src="/assets/images/about-banner.png"
                  width={540}
                  height={540}
                  loading="lazy"
                  alt="vehicle repair equipments"
                  className="w-100"
                />
              </figure>

              <div className="about-content">
                <p className="section-subtitle :dark">About Us</p>
                <h2 className="h2 section-title">{"We're Commited to Meet the quality"}</h2>
                <p className="section-text">
                  Quis autem vel eum iure reprehenderit qui in ea volu velit esse quam nihil molestiae consequatur, vel
                  illum eui dolorem eum fugiat ruo.
                </p>
                <p className="section-text">
                  Reprehenderit qui in ea volu velit esse quam nihil moe stiae consequatur, vel illum eui.
                </p>

                <ul className="about-list">
                  <li className="about-item">
                    <p>
                      <strong className="display-1 strong">8K+</strong> Happy Clients
                    </p>
                  </li>
                  <li className="about-item">
                    <p>
                      <strong className="display-1 strong">22+</strong> Instruments
                    </p>
                  </li>
                  <li className="about-item">
                    <p>
                      <strong className="display-1 strong">50+</strong> Years in market
                    </p>
                  </li>
                  <li className="about-item">
                    <p>
                      <strong className="display-1 strong">99%</strong> Projects completed
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Work Section */}
          <section className="section work" aria-labelledby="work-label">
            <div className="container">
              <p className="section-subtitle :light" id="work-label">
                Our Work
              </p>
              <h2 className="h2 section-title">Latest projects we have done</h2>

              <ul className="has-scrollbar">
                <li className="scrollbar-item">
                  <div className="work-card">
                    <figure
                      className="card-banner img-holder"
                      style={{ "--width": 350, "--height": 406 } as React.CSSProperties}
                    >
                      <Image
                        src="/assets/images/work-1.jpg"
                        width={350}
                        height={406}
                        loading="lazy"
                        alt="Engine Repair"
                        className="img-cover"
                      />
                    </figure>
                    <div className="card-content">
                      <p className="card-subtitle">Auto Repair</p>
                      <h3 className="h3 card-title">Engine Repair</h3>
                      <Link href="#" className="card-btn">
                        <span className="material-symbols-rounded">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </li>

                <li className="scrollbar-item">
                  <div className="work-card">
                    <figure
                      className="card-banner img-holder"
                      style={{ "--width": 350, "--height": 406 } as React.CSSProperties}
                    >
                      <Image
                        src="/assets/images/work-2.jpg"
                        width={350}
                        height={406}
                        loading="lazy"
                        alt="Car Tyre change"
                        className="img-cover"
                      />
                    </figure>
                    <div className="card-content">
                      <p className="card-subtitle">Auto Repair</p>
                      <h3 className="h3 card-title">Car Tyre change</h3>
                      <Link href="#" className="card-btn">
                        <span className="material-symbols-rounded">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </li>

                <li className="scrollbar-item">
                  <div className="work-card">
                    <figure
                      className="card-banner img-holder"
                      style={{ "--width": 350, "--height": 406 } as React.CSSProperties}
                    >
                      <Image
                        src="/assets/images/work-3.jpg"
                        width={350}
                        height={406}
                        loading="lazy"
                        alt="Battery Adjust"
                        className="img-cover"
                      />
                    </figure>
                    <div className="card-content">
                      <p className="card-subtitle">Auto Repair</p>
                      <h3 className="h3 card-title">Battery Adjust</h3>
                      <Link href="#" className="card-btn">
                        <span className="material-symbols-rounded">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top section">
          <div className="container">
            <div className="footer-brand">
              <Link href="#" className="logo">
                <Image src="/assets/images/logo.png" width={128} height={63} alt="autofix home" />
              </Link>
              <p className="footer-text">
                Rerum necessitatibus saepe eveniet aut et voluptates repudiandae sint et molestiae non recusandae.
              </p>
              <ul className="social-list">
                <li>
                  <Link href="#" className="social-link">
                    <Image src="/assets/images/facebook.svg" width={24} height={24} alt="facebook" />
                  </Link>
                </li>
                <li>
                  <Link href="#" className="social-link">
                    <Image src="/assets/images/instagram.svg" width={24} height={24} alt="instagram" />
                  </Link>
                </li>
                <li>
                  <Link href="#" className="social-link">
                    <Image src="/assets/images/twitter.svg" width={24} height={24} alt="twitter" />
                  </Link>
                </li>
              </ul>
            </div>

            <ul className="footer-list">
              <li>
                <p className="h3">Opening Hours</p>
              </li>
              <li>
                <p className="p">Monday – Saturday</p>
                <span className="span">12.00 – 14.45</span>
              </li>
              <li>
                <p className="p">Sunday – Thursday</p>
                <span className="span">17.30 – 00.00</span>
              </li>
              <li>
                <p className="p">Friday – Saturday</p>
                <span className="span">12.00 – 14.45</span>
              </li>
            </ul>

            <ul className="footer-list">
              <li>
                <p className="h3">Contact Info</p>
              </li>
              <li>
                <Link href="tel:+01234567890" className="footer-link">
                  <span className="material-symbols-rounded">call</span>
                  <span className="span">+01 2 3456 7890</span>
                </Link>
              </li>
              <li>
                <Link href="mailto:info@autofix.com" className="footer-link">
                  <span className="material-symbols-rounded">mail</span>
                  <span className="span">info@autofix.com</span>
                </Link>
              </li>
              <li>
                <address className="footer-link address">
                  <span className="material-symbols-rounded">location_on</span>
                  <span className="span">21 King Street Melbourne, 3000, Australia</span>
                </address>
              </li>
            </ul>
          </div>

          <Image
            src="/assets/images/footer-shape-3.png"
            width={637}
            height={173}
            loading="lazy"
            alt="Shape"
            className="shape shape-3 move-anim"
          />
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p className="copyright">Copyright 2022, codewithsadee All Rights Reserved.</p>
            <Image
              src="/assets/images/footer-shape-2.png"
              width={778}
              height={335}
              loading="lazy"
              alt="Shape"
              className="shape shape-2"
            />
            <Image
              src="/assets/images/footer-shape-1.png"
              width={805}
              height={652}
              loading="lazy"
              alt="Red Car"
              className="shape shape-1 move-anim"
            />
          </div>
        </div>
      </footer>
    </>
  )
}
