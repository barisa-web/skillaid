import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Search, BookOpen, Users, GraduationCap } from "lucide-react";

import { resources } from "../data/resources";
import { categories } from "../data/categories";
import ResourceCard from "../components/ResourceCard";
import CategoryCard from "../components/CategoryCard";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const featuredResources = resources.filter(function (resource) {
    return resource.featured;
  });

  function handleSearch(event) {
    event.preventDefault();

    navigate("/explore?search=" + encodeURIComponent(search));
  }

  return (
    <>
      <section className="bg-[#102b46] text-white">
        <div className="container-main py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="text-teal-300 font-semibold text-sm">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-5 mb-6">
              Discover Skills.
              <br />
              Build Your Future.
            </h1>

            <p className="text-slate-300 text-lg leading-8 max-w-2xl mb-9">
              Explore free learning resources, discover new interests and
              develop practical skills that can help you grow.
            </p>

            <form
              onSubmit={handleSearch}
              className="bg-white p-2 rounded-lg flex flex-col sm:flex-row max-w-xl gap-2"
            >
              <div className="flex items-center gap-2 flex-1 px-3">
                <Search className="text-slate-400" size={20} />

                <input
                  type="text"
                  value={search}
                  onChange={function (event) {
                    setSearch(event.target.value);
                  }}
                  placeholder="What do you want to learn?"
                  className="w-full outline-none text-slate-800 py-3"
                />
              </div>

              <button type="submit" className="primary-button">
                Search Resources
              </button>
            </form>

            <div className="mt-8">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 text-white font-semibold hover:text-teal-300"
              >
                Explore all resources <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-9 border-b border-slate-200">
        <div className="container-main grid grid-cols-1 sm:grid-cols-3 gap-7">
          <div className="flex items-center gap-4">
            <BookOpen className="text-teal-700" size={30} />
            <div>
              <p className="text-2xl font-bold text-[#102b46]">
                {resources.length}+
              </p>
              <p className="text-sm text-slate-500">Learning Resources</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <GraduationCap className="text-teal-700" size={30} />
            <div>
              <p className="text-2xl font-bold text-[#102b46]">
                {categories.length}
              </p>
              <p className="text-sm text-slate-500">Skill Categories</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Users className="text-teal-700" size={30} />
            <div>
              <p className="text-2xl font-bold text-[#102b46]">Free</p>
              <p className="text-sm text-slate-500">Learning Discovery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-main section-padding">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8">
          <div>
            <h2 className="section-title">Featured Resources</h2>
            <p className="section-description">
              Start learning with these selected resources.
            </p>
          </div>

          <Link
            to="/explore"
            className="text-teal-700 font-semibold flex items-center gap-2"
          >
            View all <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredResources.map(function (resource) {
            return (
              <ResourceCard
                key={resource.id}
                resource={resource}
                showActions={false}
              />
            );
          })}
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-main">
          <div className="mb-8">
            <h2 className="section-title">Explore Categories</h2>
            <p className="section-description">
              Choose an area and discover resources that match your interests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map(function (category) {
              const count = resources.filter(function (resource) {
                return resource.category === category.name;
              }).length;

              return (
                <CategoryCard
                  key={category.id}
                  category={category}
                  resourceCount={count}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-main py-16">
        <div className="bg-[#eaf3f4] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-7">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#102b46] mb-3">
              Ready to develop a new skill?
            </h2>

            <p className="text-slate-600">
              Find a learning resource and start making progress today.
            </p>
          </div>

          <Link to="/explore" className="primary-button shrink-0">
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;