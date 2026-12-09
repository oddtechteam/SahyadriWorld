import { FaqJsonLd } from "../../../seo/Seo";

const FAQS = [
  {
    id: "One",
    q: "What curriculum does The Sahyadri School follow?",
    a: "The Sahyadri School follows a comprehensive CBSE curriculum, designed to promote conceptual learning, creativity, and critical thinking. We integrate academics with life skills, values, and co-curricular programs for holistic development.",
  },
  {
    id: "Two",
    q: "How can I apply for my child’s admission?",
    a: "You can apply online through our Admissions page or visit the school campus. Fill out the registration form, submit required documents, and our admissions team will guide you through the process, including interaction and assessment (if applicable).",
  },
  {
    id: "Three",
    q: "What facilities does the school provide?",
    a: "The school offers smart classrooms, science and computer labs, a library, sports grounds, art and music rooms, transport services, and a safe, eco-friendly campus designed for interactive and joyful learning.",
  },
  {
    id: "Four",
    q: "Does the school focus on extracurricular activities?",
    a: "Yes. The Sahyadri School emphasizes a balance between academics and extracurriculars. Students can participate in sports, arts, music, robotics, and leadership programs, which build confidence, teamwork, and creativity.",
  },
];

const FaqHomeThree = () => {
  return (
    <>
      <FaqJsonLd items={FAQS} />
      <section className="faq-section fix section-padding mt-5 pt-0">
        <div className="container">
          <div className="faq-wrapper style-2">
            <div className="row g-4 align-items-center">
              {/* FAQ Content */}
              <div className="col-lg-6">
                <div className="faq-content">
                  <div className="section-title color-blue">
                    <h3 className="wow fadeInUp">Have Questions?</h3>
                    <h2 className="wow fadeInUp" data-wow-delay=".3s">
                      Frequently Asked <br /> Questions
                    </h2>
                  </div>

                  <div className="faq-items mt-4 mt-md-0 mb-0">
                    <div className="accordion" id="accordionExample">
                      {FAQS.map((item, i) => {
                        const open = i === 0;
                        return (
                          <div
                            className={`accordion-item${i === FAQS.length - 1 ? " mb-0" : ""} wow fadeInUp`}
                            data-wow-delay={`.${(i + 1) * 2}s`}
                            key={item.id}
                          >
                            <h2 className="accordion-header" id={`heading${item.id}`}>
                              <button
                                className={`accordion-button${open ? "" : " collapsed"}`}
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#collapse${item.id}`}
                                aria-expanded={open}
                                aria-controls={`collapse${item.id}`}
                              >
                                {item.q}
                              </button>
                            </h2>
                            <div
                              id={`collapse${item.id}`}
                              className={`accordion-collapse collapse${open ? " show" : ""}`}
                              aria-labelledby={`heading${item.id}`}
                              data-bs-parent="#accordionExample"
                            >
                              <div className="accordion-body">
                                <p>{item.a}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Image */}
<div className="col-lg-6">
  <div
    className="faq-image-2"
    style={{
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    }}
  >
    {/* Main Image */}
    {/* <img
      src="assets/img/sah/1_11zon_11zon.webp"
      alt="FAQ Illustration"
      className="wow img-custom-anim-left"
      style={{
        borderRadius: "30px",
        width: "100%",
        maxWidth: "500px",
        height: "auto",
        objectFit: "cover",

      }}
    /> */}
    <img loading="lazy" decoding="async"
  src="assets/img/sah/1_11zon_11zon.webp"
  alt="Students of The Sahyadri School gathered on the campus steps"
  className="wow img-custom-anim-left"
  style={{
    borderRadius: "30px",
    width: "100%",
    maxWidth: "500px",
    height: "auto",
    objectFit: "cover",
  // 🔹 Moves image slightly upward
  }}
/>


    {/* Secondary Image */}
    <div
      className="quote-shape float-bob-x hide-on-mobile"
      style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <img loading="lazy" decoding="async"
        src="/assets/img/imgnew/IMG_6931_11zon11_11zon.webp"
        alt="Students and teachers at a school event"
        className="wow img-custom-anim-left"
        style={{
          borderRadius: "30px",
          width: "100%",
          maxWidth: "300px",
          height: "auto",
          objectFit: "cover",
             marginBottom: "-50px",
        }}
      />
    </div>

    {/* CSS for hiding on mobile */}
    <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .hide-on-mobile {
            display: none !important;
          }
        }
      ` }} />
  </div>
</div>


            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqHomeThree;
