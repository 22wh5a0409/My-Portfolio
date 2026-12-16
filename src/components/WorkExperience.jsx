
import React from "react";
import "./WorkExperience.css";
import workWoman from "../assets/work-woman.png";

const WorkExperience = () => {
  return (
    <section className="work-section" id="work">

      <div className="work-layout">

        {/* LEFT SECTION */}
        <div className="work-left">

          <div className="work-heading">
            <span>MY PROFESSIONAL JOURNEY</span>
            <h2>Experience</h2>
          </div>

          <p className="work-intro">
            Every professional journey begins with a
            first step. I look forward to starting my
            career, gaining industry experience,
            developing new skills, and contributing
            to meaningful projects.
          </p>

          {/* PROFESSIONAL WOMAN IMAGE */}
          <div className="work-illustration">
            <img
              src={workWoman}
              alt="Professional woman working on laptop"
            />
          </div>

        </div>

        {/* RIGHT SECTION - EXPERIENCE TIMELINE */}
        <div className="work-timeline">

          <div className="timeline-entry">

            {/* COMPANY NAME AND DURATION */}
            <div className="timeline-company">
              <h3>Company Name</h3>
              <p>Joining date to be updated</p>
            </div>

            {/* TIMELINE DOT */}
            <div className="timeline-marker">
              <span className="timeline-dot"></span>
            </div>

            {/* JOB ROLE AND DESCRIPTION */}
            <div className="timeline-description">

              <h3>Job Designation</h3>

              <p>
                My professional role, responsibilities,
                technical skills, tools, and key
                contributions will be updated here
                after joining an organization.
              </p>

              <span className="timeline-status">
                Future Experience
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default WorkExperience;
