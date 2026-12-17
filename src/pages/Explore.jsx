import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { resources } from "../data/resources";
import ResourceCard from "../components/ResourceCard";

import {
  getSavedResources,
  saveResource,
  removeSavedResource,
  getCompletedResources,
  completeResource,
  uncompleteResource,
} from "../utils/storage";

function Explore() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [level, setLevel] = useState("All");
  const [sort, setSort] = useState("default");

  const [saved, setSaved] = useState(getSavedResources);
  const [completed, setCompleted] = useState(getCompletedResources);

  const filteredResources = useMemo(function () {
    let result = resources.filter(function (resource) {
      const matchesSearch =
        resource.title.toLowerCase().includes(search.toLowerCase()) ||
        resource.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || resource.category === category;

      const matchesLevel =
        level === "All" || resource.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });

    if (sort === "title") {
      result = [...result].sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    if (sort === "duration") {
      result = [...result].sort(function (a, b) {
        return parseInt(a.duration) - parseInt(b.duration);
      });
    }

    return result;
  }, [search, category, level, sort]);

  function handleSave(id) {
    if (saved.includes(id)) {
      setSaved(removeSavedResource(id));
    } else {
      setSaved(saveResource(id));
    }
  }

  function handleComplete(id) {
    if (completed.includes(id)) {
      setCompleted(uncompleteResource(id));
    } else {
      setCompleted(completeResource(id));
    }
  }

  return (
    <section className="container-main section-padding">
      <div className="mb-10">
        <h1 className="section-title text-3xl">Explore Learning Resources</h1>

        <p className="section-description">
          Discover learning materials and find the skills you want to develop.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 mb-9">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            value={search}
            onChange={function (event) {
              setSearch(event.target.value);
            }}
            placeholder="Search resources..."
            className="border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-teal-600 md:col-span-1"
          />

          <select
            value={category}
            onChange={function (event) {
              setCategory(event.target.value);
            }}
            className="border border-slate-200 rounded-lg px-4 py-3 outline-none"
          >
            <option value="All">All Categories</option>

            {Array.from(new Set(resources.map(function (item) {
              return item.category;
            }))).map(function (name) {
              return (
                <option key={name} value={name}>
                  {name}
                </option>
              );
            })}
          </select>

          <select
            value={level}
            onChange={function (event) {
              setLevel(event.target.value);
            }}
            className="border border-slate-200 rounded-lg px-4 py-3 outline-none"
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={sort}
            onChange={function (event) {
              setSort(event.target.value);
            }}
            className="border border-slate-200 rounded-lg px-4 py-3 outline-none"
          >
            <option value="default">Default Sorting</option>
            <option value="title">Sort by Title</option>
            <option value="duration">Sort by Duration</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-[#102b46]">
          Available Resources
        </h2>

        <p className="text-sm text-slate-500">
          {filteredResources.length} results found
        </p>
      </div>

      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(function (resource) {
            return (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isSaved={saved.includes(resource.id)}
                isCompleted={completed.includes(resource.id)}
                onSave={function () {
                  handleSave(resource.id);
                }}
                onComplete={function () {
                  handleComplete(resource.id);
                }}
              />
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <h3 className="text-xl font-bold text-[#102b46] mb-2">
            No resources found
          </h3>

          <p className="text-slate-500 mb-5">
            Try another search term or change your filters.
          </p>

          <button
            className="primary-button"
            onClick={function () {
              setSearch("");
              setCategory("All");
              setLevel("All");
              setSort("default");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Explore;