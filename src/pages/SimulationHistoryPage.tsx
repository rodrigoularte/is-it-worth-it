import { useState } from "react";

import HistoryCard from "@/components/SimulationHistory/Card";
import { useSimulationStorage } from "@/hooks/useSimulationStorage";

export default function SimulationHistoryPage() {
  const { getAllSimulations } = useSimulationStorage();

  const [simulations, setSimulations] = useState(() => getAllSimulations());

  const onDelete = (id: string) => {
    setSimulations((prev) => prev.filter((simulation) => simulation.id !== id));
  };

  return (
    <main className="mx-auto flex h-full w-full max-w-6xl flex-1 flex-col px-4 py-10 sm:py-12">
      <h1 className="text-foreground mb-8 text-2xl font-semibold sm:text-3xl">
        Histórico de simulações
      </h1>
      <div className="flex flex-col gap-4">
        {simulations.length > 0 ? (
          simulations.map((simulation) => (
            <HistoryCard
              key={simulation.id}
              id={simulation.id}
              purchase={simulation.purchase}
              purchaseValue={simulation.purchaseValue}
              simulationStatus={simulation.insight?.feasibility.status}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p>Nenhuma simulação encontrada.</p>
        )}
      </div>
    </main>
  );
}
