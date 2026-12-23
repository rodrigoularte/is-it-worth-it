import { Trash } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import { useSimulationStorage } from "@/hooks/useSimulationStorage";
import type { SimulationStatus } from "@/services/aiService";
import { addCurrencySymbol } from "@/utils/currency";

import { Badge } from "../ui/Badge";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";

interface Props {
  id: string;
  purchase: string;
  purchaseValue: string;
  simulationStatus?: SimulationStatus;
  onDelete?: (id: string) => void;
}

export default function HistoryCard({
  id,
  purchase,
  purchaseValue,
  simulationStatus,
  onDelete,
}: Props) {
  const [open, setOpen] = useState(false);

  const { deleteSimulation } = useSimulationStorage();

  const handleDelete = () => {
    deleteSimulation(id);
    onDelete?.(id);
    setOpen(false);
  };

  return (
    <>
      <div className="bg-card xs:flex-row flex flex-col justify-between rounded-2xl p-6 shadow-[2px_2px_8px_0px_rgba(0,0,0,0.2)]">
        <div className="mb-4 flex w-full flex-col justify-center sm:mb-0 md:w-1/2 md:flex-row">
          <div className="flex w-full items-center md:w-2/3">
            <h2 className="capitalize">{purchase}</h2>
          </div>
          <div className="flex items-center font-bold md:w-1/3">
            <p>{addCurrencySymbol(purchaseValue)}</p>
          </div>
        </div>
        <div className="flex w-full flex-col justify-between md:w-1/2 md:flex-row">
          <div className="xs:justify-end mb-4 flex w-full items-center md:mb-0 md:w-1/2 md:justify-start">
            {simulationStatus && (
              <Badge
                type={simulationStatus}
                label={{
                  safe: "Vale a pena!",
                  attention: "Pense um pouco mais",
                  danger: "Não vale a pena",
                }}
              />
            )}
          </div>
          <div className="xs:justify-end flex w-full items-center justify-between md:w-1/2 md:max-w-48 md:justify-between">
            <Button className="xs:w-auto w-40">
              <Link to={`/result/${id}`} className="w-full">
                Ver detalhes
              </Link>
            </Button>
            <Button
              variant="ghost"
              icon={Trash}
              className="text-red-600"
              aria-label="Excluir simulação"
              onClick={() => setOpen(true)}
            />
          </div>
        </div>
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Excluir simulação?"
        description="Esta ação não pode ser desfeita."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleDelete}>Excluir</Button>
          </>
        }
      />
    </>
  );
}
