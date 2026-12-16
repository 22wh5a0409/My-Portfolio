
import React from "react";
import "./WorkExperience.css";
import workWoman from "../assets/work-woman.png";

const WorkExperience = () => {
  return (
    <section className="work-section" id="work">

      <div className="work-layout">

        {/* LEFT SECTION */}

        <div className="work-left">

          {/* SECTION HEADING */}

          <div className="work-heading">
            <span>MY CAREER STORY</span>
            <h2>My Professional Journey</h2>
          </div>

          {/* INTRODUCTION */}

          <p className="work-intro">
            Every professional journey begins with a
            first step. I am excited to begin my career,
            explore new opportunities, strengthen my
            technical skills, and contribute to
            meaningful projects while continuously
            learning and growing.
          </p>

          {/* PROFESSIONAL WOMAN ILLUSTRATION */}

          <div className="work-illustration">
            <img
              src={workWoman}
              alt="Professional woman working on a laptop"
              loading="lazy"
            />
          </div>

        </div>

        {/* RIGHT SECTION - EXPERIENCE TIMELINE */}

        <div className="work-timeline">

          <div className="timeline-entry">

            {/* COMPANY NAME AND EMPLOYMENT DURATION */}

            <div className="timeline-company">
              <h3>Career Begins Soon</h3>

              <p>Looking Ahead</p>
            </div>

            {/* CENTRAL TIMELINE MARKER */}

            <div className="timeline-marker">
              <span className="timeline-dot"></span>
            </div>

            {/* JOB ROLE AND DESCRIPTION */}

            <div className="timeline-description">

              <h3>Future Opportunities</h3>

              <p>
                Looking forward to starting my
                professional journey, gaining practical
                industry experience, applying my
                technical knowledge, and making
                meaningful contributions.
              </p>

              <span className="timeline-status">
                Open to Opportunities
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WorkExperience;

