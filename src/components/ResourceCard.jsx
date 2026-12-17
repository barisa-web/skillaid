import { Clock, Bookmark, CheckCircle } from "lucide-react";

function ResourceCard({
  resource,
  isSaved,
  isCompleted,
  onSave,
  onComplete,
  showActions = true,
}) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="bg-[#eaf3f4] h-36 flex items-center justify-center">
        <div className="text-teal-700 text-4xl font-bold">
          {resource.category.charAt(0)}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-center gap-2 mb-3">
          <span className="text-xs font-semibold bg-teal-50 text-teal-800 px-3 py-1 rounded-full">
            {resource.category}
          </span>

          <span className="text-xs text-slate-500">
            {resource.type}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#102b46] mb-2">
          {resource.title}
        </h3>

        <p className="text-sm text-slate-600 leading-6 mb-4 flex-1">
          {resource.description}
        </p>

        <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
          <span>{resource.level}</span>

          <span className="flex items-center gap-1">
            <Clock size={15} />
            {resource.duration}
          </span>
        </div>

        <a
          href={resource.link}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button w-full"
        >
          Start Learning
        </a>

        {showActions && (
          <div className="flex gap-2 mt-3">
            {onSave && (
              <button
                onClick={onSave}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <Bookmark
                  size={16}
                  fill={isSaved ? "currentColor" : "none"}
                />
                {isSaved ? "Saved" : "Save"}
              </button>
            )}

            {onComplete && (
              <button
                onClick={onComplete}
                className="flex-1 flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <CheckCircle
                  size={16}
                  fill={isCompleted ? "currentColor" : "none"}
                />
                {isCompleted ? "Completed" : "Complete"}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default ResourceCard;