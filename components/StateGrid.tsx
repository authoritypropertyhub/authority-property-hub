import StateCard from "./StateCard";
import { states } from "../data/states";

export default function StateGrid() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">

      <h2 className="text-3xl font-bold mb-8">
        Browse by State
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {states.map((state) => (
          <StateCard
            key={state.id}
            name={state.name}
            slug={state.slug}
          />
        ))}

      </div>

    </section>
  );
}