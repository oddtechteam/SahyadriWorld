import { FaqJsonLd } from "../../seo/Seo";

const FAQS = [
  {
    q: "What curriculum does The Sahyadri School follow?",
    a: "We follow the CBSE curriculum, designed to foster conceptual understanding, creativity, and holistic development. Our teaching integrates modern learning methodologies with traditional values.",
  },
  {
    q: "Do you provide day boarding facilities?",
    a: "Yes! The Sahyadri School offers a structured Day Boarding Program from 8 AM to 6 PM. Students enjoy nutritious meals, academic support, co-curricular activities, and sports under supervision.",
  },
  {
    q: "How can I apply for admission?",
    a: "You can fill out our online admission form available on the website under the “Admissions” section or visit the school’s administrative office. Our admission team will assist you through every step of the process.",
  },
  {
    q: "What grades are currently offered?",
    a: "We currently offer classes from Nursery to Grade X, with plans to expand to higher grades in upcoming academic years.",
  },
  {
    q: "What co-curricular activities are available?",
    a: "We offer a wide range of co-curricular programs like music, dance, theatre, art, robotics, coding, yoga, and sports to promote creativity, teamwork, and leadership.",
  },
  {
    q: "What safety measures are in place for students?",
    a: "The safety of our students is our top priority. Our campus is equipped with 24/7 CCTV surveillance, trained security staff, first-aid facilities, and child-friendly infrastructure.",
  },
  {
    q: "What are the school timings?",
    a: "The regular school timings are from 8:00 AM to 2:30 PM. Day boarding students stay till 6:00 PM with supervised study sessions and activities.",
  },
  {
    q: "How can parents stay updated on their child’s progress?",
    a: "Parents can access our digital portal for regular updates, progress reports, event notifications, and teacher communication. We also conduct PTMs and parent workshops frequently.",
  },
];

const COLUMNS = [
  { id: "accordionLeft", items: FAQS.slice(0, 4) },
  { id: "accordionRight", items: FAQS.slice(4) },
];

const FaqArea = () => {
  return (
    <>
      <FaqJsonLd items={FAQS} />
      <section className="faq-section section-padding pt-0 fix">
        <div className="faq-wrapper style-5">
          <div className="container">
            <div className="section-title text-center mb-5">
              <h6 style={{ color: "#0066cc" }}>Questions & Answers</h6>
              <h2 style={{ color: "#0b2b5c", fontWeight: 700 }}>
                Frequently Asked Questions
              </h2>
              <p
                style={{
                  color: "#004080",
                  maxWidth: "700px",
                  margin: "10px auto 0",
                }}
              >
                Here are some of the most common questions we receive from
                parents and guardians about The Sahyadri School admissions,
                programs, and facilities.
              </p>
            </div>

            <div className="row g-4">
              {COLUMNS.map((column) => (
                <div className="col-lg-6" key={column.id}>
                  <div className="faq-content">
                    <div className="accordion" id={column.id}>
                      {column.items.map((item, i) => {
                        const n = FAQS.indexOf(item) + 1;
                        const open = n === 1;
                        return (
                          <div
                            className={`accordion-item${i === column.items.length - 1 ? " mb-0" : ""}`}
                            key={n}
                          >
                            <h2 className="accordion-header" id={`q${n}`}>
                              <button
                                className={`accordion-button${open ? "" : " collapsed"}`}
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#a${n}`}
                                aria-expanded={open}
                                aria-controls={`a${n}`}
                              >
                                {item.q}
                              </button>
                            </h2>
                            <div
                              id={`a${n}`}
                              className={`accordion-collapse collapse${open ? " show" : ""}`}
                              aria-labelledby={`q${n}`}
                              data-bs-parent={`#${column.id}`}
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
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqArea;
