import {
  Code,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  Palette,
  Monitor,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const iconMap = {
  Code: Code,
  ChartNoAxesCombined: ChartNoAxesCombined,
  BriefcaseBusiness: BriefcaseBusiness,
  Palette: Palette,
  Monitor: Monitor,
};

function CategoryCard({ category, resourceCount }) {
  const Icon = iconMap[category.icon] || Code;

  return (
    <Link
      to={"/explore?category=" + encodeURIComponent(category.name)}
      className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow group"
    >
      <div className="w-12 h-12 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-5">
        <Icon size={25} />
      </div>

      <h3 className="text-lg font-bold text-[#102b46] mb-2">
        {category.name}
      </h3>

      <p className="text-sm text-slate-600 leading-6 mb-5">
        {category.description}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-500">
          {resourceCount} resources
        </span>

        <ArrowRight
          size={18}
          className="text-teal-700 group-hover:translate-x-1 transition-transform"
        />
      </div>
    </Link>
  );
}

export default CategoryCard;