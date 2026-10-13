import Count from "../../../common/Count";
import "./ChooseHomeOne.css";

const stats = [
  {
    icon: "flaticon-satisfaction",
    number: 100,
    suffix: "%",
    label: "Holistic Growth",
    text: "Parents trust us for quality learning and holistic growth.",
    accent: "#7bc5e5",
    ink: "#031F42",
  },
  {
    icon: "flaticon-graduation",
    number: 1200,
    suffix: "+",
    label: "Students Enrolled",
    text: "Sahyadri shapes bright minds through innovation.",
    accent: "#123467",
    ink: "#ffffff",
  },
  {
    icon: "flaticon-teacher",
    number: 80,
    suffix: "+",
    label: "Instructors",
    text: "Expert teachers inspire values and excellence daily.",
    accent: "#FFD25D",
    ink: "#031F42",
  },
];

const ChooseHomeOne = () => {
  return (
    <section className="wcu-section">
      <div className="container">
        <div className="wcu-head">
          <span className="wcu-eyebrow wow fadeInUp">Why Choose Us</span>
          <h2 className="wcu-title wow fadeInUp" data-wow-delay=".2s">
            Empower Young Minds with Our{" "}
            <span>Inspiring and Nurturing</span> Environment
          </h2>
        </div>

        <div className="wcu-grid">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className="wcu-card wow fadeInUp"
              data-wow-delay={`${0.2 + index * 0.15}s`}
              style={
                {
                  "--wcu-accent": item.accent,
                  "--wcu-ink": item.ink,
                } as React.CSSProperties
              }
            >
              <div className="wcu-icon">
                <i className={item.icon}></i>
              </div>
              <div className="wcu-content">
                <div className="wcu-number">
                  <Count number={item.number} text={item.suffix} />
                </div>
                <h4 className="wcu-label">{item.label}</h4>
                <p className="wcu-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseHomeOne;
