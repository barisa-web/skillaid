import { useState } from "react";
import { BookOpen, Bookmark, CheckCircle, Trash2 } from "lucide-react";

import { resources } from "../data/resources";
import ResourceCard from "../components/ResourceCard";

import {
  getSavedResources,
  removeSavedResource,
  getCompletedResources,
  completeResource,
  uncompleteResource,
} from "../utils/storage";

function MyLearning() {
  const [saved, setSaved] = useState(getSavedResources);
  const [completed, setCompleted] = useState(getCompletedResources);

  const savedResources = resources.filter(function (resource) {
    return saved.includes(resource.id);
  });

  const completedResources = resources.filter(function (resource) {
    return completed.includes(resource.id);
  });

  const progress =
    saved.length === 0
      ? 0
      : Math.round((completed.length / saved.length) * 100);

  function handleRemove(id) {
    setSaved(removeSavedResource(id));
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
        <h1 className="section-title text-3xl">My Learning</h1>

        <p className="section-description">
          Manage your saved resources and track your learning progress.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <Bookmark className="text-teal-700 mb-4" size={27} />

          <p className="text-3xl font-bold text-[#102b46]">
            {saved.length}
          </p>

          <p className="text-slate-500 mt-1">Saved Resources</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <CheckCircle className="text-teal-700 mb-4" size={27} />

          <p className="text-3xl font-bold text-[#102b46]">
            {completed.length}
          </p>

          <p className="text-slate-500 mt-1">Completed Resources</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <BookOpen className="text-teal-700 mb-4" size={27} />

          <p className="text-3xl font-bold text-[#102b46]">
            {progress}%
          </p>

          <p className="text-slate-500 mt-1">Learning Progress</p>

          <div className="bg-slate-100 rounded-full h-2 mt-4 overflow-hidden">
            <div
              className="bg-teal-700 h-full rounded-full"
              style={{ width: progress + "%" }}
            />
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold text-[#102b46] mb-6">
          Saved Resources
        </h2>

        {savedResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedResources.map(function (resource) {
              return (
                <div key={resource.id} className="relative">
                  <ResourceCard
                    resource={resource}
                    isSaved={true}
                    isCompleted={completed.includes(resource.id)}
                    onComplete={function () {
                      handleComplete(resource.id);
                    }}
                    showActions={true}
                  />

                  <button
                    onClick={function () {
                      handleRemove(resource.id);
                    }}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow text-red-600 hover:bg-red-50"
                    aria-label="Remove saved resource"
                    title="Remove saved resource"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <Bookmark className="mx-auto text-slate-400 mb-4" size={35} />

            <h3 className="font-bold text-lg text-[#102b46]">
              No saved resources yet
            </h3>

            <p className="text-slate-500 mt-2">
              Visit Explore and save resources you want to learn.
            </p>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#102b46] mb-6">
          Completed Learning
        </h2>

        {completedResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedResources.map(function (resource) {
              return (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isSaved={saved.includes(resource.id)}
                  isCompleted={true}
                  onSave={function () {
                    if (saved.includes(resource.id)) {
                      setSaved(removeSavedResource(resource.id));
                    } else {
                      setSaved(getSavedResources().concat(resource.id));
                      localStorage.setItem(
                        "skillaid_saved",
                        JSON.stringify(getSavedResources().concat(resource.id))
                      );
                    }
                  }}
                  onComplete={function () {
                    handleComplete(resource.id);
                  }}
                />
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-slate-500">
              Your completed resources will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default MyLearning;