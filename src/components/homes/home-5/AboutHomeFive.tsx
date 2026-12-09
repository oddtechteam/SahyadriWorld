// import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Link } from "react-router-dom";

const AboutHomeFive = () => {
  // const percentage = 98;
  // const percentage2 = 97;

  return (
    <>
      <section className="about-section fix section-padding pt-3 mt-5 pb-2">
        <div className="container">
          <div className="about-wrapper-4">
            <div className="row g-4">
              {/* Left Image Section */}
              <div className="col-lg-4">
                <div className="about-image">
                  <img loading="lazy" decoding="async"
                    src="assets/img/about/abtm.png"
                    alt="Sahyadri Campus"
                    className="wow img-custom-anim-left"
                    data-wow-duration="1.5s"
                    data-wow-delay="0.3s"
                    style={{ borderRadius: "10px" }}
                  />
                  {/* <div className="about-image-2">
                    <img
                      src="assets/img/sah/abtm.jpeg"
                      alt="Sahyadri Students"
                      className="wow img-custom-anim-top"
                      data-wow-duration="1.5s"
                      data-wow-delay="0.5s"
                      style={{ borderRadius: "10px" }}
                    />
                  </div> */}
                </div>
              </div>

              {/* Right Content Section */}
              <div className="col-lg-8">
                <div className="about-content">
                  <div className="section-title color-blue">
                    <h6 className="wow fadeInUp">About The Sahyadri School</h6>
                    <h3 className="wow fadeInUp" data-wow-delay=".3s">
                      Shaping young minds for 23 years with love and learning.
                    </h3>
                    
                    {/* Foundation Badge/Note */}
                    <div className="foundation-note mt-2 wow fadeInUp" data-wow-delay=".4s">
                      <p style={{ 
                        fontSize: "14px", 
                        color: "#2c3e50",
                        fontStyle: "italic",
                        borderLeft: "3px solid #3498db",
                        paddingLeft: "10px",
                        marginTop: "5px"
                      }}>
                        <strong>Operating under:</strong> SHRI S P DESHMUKH EDUCATION FOUNDATION
                      </p>
                    </div>
                  </div>

                  <p
                    className="mt-4 mt-md-0 wow fadeInUp"
                    data-wow-delay=".5s"
                    style={{ fontSize: "15px" }}
                  >
                    The Sahyadri School, operating under the esteemed <strong>SHRI S P DESHMUKH EDUCATION FOUNDATION</strong>, 
                    has been shaping young minds for 23 years with care, knowledge, and inspiration, 
                    empowering every student to dream big and achieve greatness.
                    We are committed to nurturing confident, compassionate, 
                    and future-ready individuals who will lead with wisdom and integrity.
                  </p>

                  {/* Progress Bars */}
                  {/* <div className="circle-progress-bar-wrapper">
                    <div
                      className="single-circle-bar wow fadeInUp"
                      data-wow-delay=".3s"
                    >
                      <div className="circle-bar">
                        <CircularProgressbar
                          value={percentage}
                          text={⁠ ${percentage}% ⁠}
                        />
                      </div>
                      <div className="content">
                        <h6>
                          Academic <br /> Excellence
                        </h6>
                      </div>
                    </div>

                    <div
                      className="single-circle-bar wow fadeInUp"
                      data-wow-delay=".5s"
                    >
                      <div className="circle-bar">
                        <CircularProgressbar
                          value={percentage2}
                          text={⁠ ${percentage2}% ⁠}
                        />
                      </div>
                      <div className="content">
                        <h6>
                          Holistic <br /> Development
                        </h6>
                      </div>
                    </div>
                  </div> */}

                  {/* Key Features */}
                  <div className="row g-4 mt-3">
                    <div
                      className="col-lg-6 wow fadeInUp"
                      data-wow-delay=".3s"
                    >
                      <ul className="list">
                        <li>
                          <i className="fas fa-check-circle"></i>
                          Smart Classrooms 
                        </li>
                        <li>
                          <i className="fas fa-check-circle"></i>
                          AI, Robotics & 3D Printing Labs
                        </li>
                        <li>
                          <i className="fas fa-check-circle"></i>
                          Performing Arts & Music Studio
                        </li>
                        {/* <li>
                          <i className="fas fa-check-circle"></i>
                          Backed by <strong>SHRI S P DESHMUKH EDUCATION FOUNDATION</strong>
                        </li> */}
                      </ul>
                    </div>

                    <div
                      className="col-lg-6 wow fadeInUp"
                      data-wow-delay=".5s"
                    >
                      <ul className="list">
                        <li>
                          <i className="fas fa-check-circle"></i>
                          Sports, Yoga & Fitness Programs
                        </li>
                        <li>
                          <i className="fas fa-check-circle"></i>
                          Day Boarding (9 AM – 5 PM)
                        </li>
                        <li>
                          <i className="fas fa-check-circle"></i>
                          Healthy Meals & Safe Campus
                        </li>
                        <li>
                          <i className="fas fa-check-circle"></i>
                          23 Years of Educational Excellence
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Button & Author */}
                  <div className="about-author mt-4 justify-content-center">
                    <div
                      className="about-button wow fadeInUp"
                      data-wow-delay=".3s"
                    >
                      <Link
                        to="/"
                        className="theme-btn"
                        style={{
                          width: "200px",
                          textAlign: "center",
                          display: "block",
                        }}
                      >
                        Learn More
                      </Link>
                    </div>
                    
                    {/* Foundation Note at bottom */}
                    <div
                      className="foundation-footer mt-3 wow fadeInUp"
                      data-wow-delay=".5s"
                      style={{
                        fontSize: "13px",
                        color: "#7f8c8d",
                        textAlign: "center",
                        borderTop: "1px solid #eee",
                        paddingTop: "15px",
                        marginTop: "15px"
                      }}
                    >
                      <p>
                        <strong>The Sahyadri School</strong> is proudly operated under the 
                        <strong> SHRI S P DESHMUKH EDUCATION FOUNDATION</strong>, 
                        continuing a legacy of quality education since 2001.
                      </p>
                    </div>
                    
                    {/* <div
                      className="author-image d-flex align-items-center gap-3 wow fadeInUp"
                      data-wow-delay=".5s"
                    >
                        <img
                        src="assets/img/about/signture.png"
                        alt="Signature"
                        style={{ width: "100px" }}
                      />

                      <img
                        src="assets/img/about/client.jpg"
                        alt="Principal"
                        style={{ width: "60px", borderRadius: "50%" }}
                      />
                    
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutHomeFive;