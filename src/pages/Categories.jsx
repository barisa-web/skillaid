import { categories } from "../data/categories";
import { resources } from "../data/resources";
import CategoryCard from "../components/CategoryCard";

function Categories() {
  return (
    <section className="container-main section-padding">
      <div className="max-w-2xl mb-12">
        <h1 className="section-title text-3xl">Learning Categories</h1>

        <p className="section-description">
          Explore different learning areas and find resources that help you
          build practical knowledge and skills.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

      <div className="mt-14 bg-[#eaf3f4] rounded-xl p-8">
        <h2 className="text-2xl font-bold text-[#102b46] mb-3">
          Keep Exploring
        </h2>

        <p className="text-slate-600 leading-7">
          Every category provides an opportunity to learn something new.
          Select a category above to explore its available resources.
        </p>
      </div>
    </section>
  );
}

export default Categories;