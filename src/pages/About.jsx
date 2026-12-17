import { Target, Eye, BookOpen, Users } from "lucide-react";

function About() {
  return (
    <>
      <section className="bg-[#102b46] text-white py-20">
        <div className="container-main max-w-4xl text-center">
          <p className="text-teal-300 font-semibold mb-4">
            ABOUT SKILLAID
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Making Learning Easier for Everyone
          </h1>

          <p className="text-slate-300 text-lg leading-8">
            SkillAid is a learning resource discovery platform designed to
            help people find useful educational materials and develop
            practical skills.
          </p>
        </div>
      </section>

      <section className="container-main section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="section-title">Who We Are</h2>

            <p className="section-description leading-8">
              SkillAid brings learning resources together in one organized
              platform. Instead of searching across different websites
              without direction, learners can explore resources based on
              their interests and learning goals.
            </p>

            <p className="section-description leading-8">
              Our goal is to make it easier for learners to discover
              educational opportunities and take responsibility for their
              personal development.
            </p>
          </div>

          <div className="bg-[#eaf3f4] rounded-2xl p-10">
            <BookOpen size={45} className="text-teal-700 mb-5" />

            <h3 className="text-2xl font-bold text-[#102b46] mb-4">
              Learning Without Limits
            </h3>

            <p className="text-slate-600 leading-7">
              Discover resources in programming, data analysis, business,
              design and digital skills.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Purpose</h2>

            <p className="section-description">
              The principles that guide the SkillAid platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="border border-slate-200 rounded-xl p-8">
              <Target className="text-teal-700 mb-5" size={35} />

              <h3 className="text-xl font-bold text-[#102b46] mb-3">
                Our Mission
              </h3>

              <p className="text-slate-600 leading-7">
                To make it easier for people to discover accessible learning
                resources and develop knowledge and practical skills.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-8">
              <Eye className="text-teal-700 mb-5" size={35} />

              <h3 className="text-xl font-bold text-[#102b46] mb-3">
                Our Vision
              </h3>

              <p className="text-slate-600 leading-7">
                To become a useful platform that supports continuous
                learning, personal growth and skills development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main section-padding">
        <div className="text-center max-w-2xl mx-auto">
          <Users size={40} className="text-teal-700 mx-auto mb-5" />

          <h2 className="section-title">How SkillAid Works</h2>

          <p className="section-description">
            Explore categories, find useful learning materials, save the
            resources you like and track your progress through your personal
            learning page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {[
            {
              number: "01",
              title: "Explore",
              description: "Browse learning resources and skill categories.",
            },
            {
              number: "02",
              title: "Save",
              description: "Keep useful resources in your personal learning list.",
            },
            {
              number: "03",
              title: "Progress",
              description: "Mark completed resources and monitor your progress.",
            },
          ].map(function (step) {
            return (
              <div
                key={step.number}
                className="bg-white border border-slate-200 rounded-xl p-7"
              >
                <p className="text-teal-700 text-2xl font-bold mb-4">
                  {step.number}
                </p>

                <h3 className="text-lg font-bold text-[#102b46] mb-2">
                  {step.title}
                </h3>

                <p className="text-slate-600 leading-6">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default About;