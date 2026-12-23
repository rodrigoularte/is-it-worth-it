import type { SimulationFormData, SimulationRecord } from "@/data/simulation";

const LOCAL_STORAGE_KEY = "simulation-data";

export const useSimulationStorage = () => {
  const saveFormData = (formaData: SimulationFormData) => {
    const id = crypto.randomUUID();
    const record: SimulationRecord = { ...formaData, id };

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    const savedData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : [];

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...savedData, record]),
    );

    return id;
  };

  const getFormData = (id: string) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storage) {
      return null;
    }

    const savedData = JSON.parse(storage) as SimulationRecord[];

    return savedData.find((record) => record.id === id) || null;
  };

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    const savedData = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : [];

    const updatedData = savedData.map((record) =>
      record.id === id ? data : record,
    );

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedData));
  };

  const getAllSimulations = () => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!storage) {
      return [];
    }

    return JSON.parse(storage) as SimulationRecord[];
  };

  const deleteSimulation = (id: string) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY);
    const savedData: SimulationRecord[] = storage
      ? (JSON.parse(storage) as SimulationRecord[])
      : [];

    const updatedData = savedData.filter((data) => data.id !== id);

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedData));
  };

  return {
    saveFormData,
    getFormData,
    updateSimulation,
    getAllSimulations,
    deleteSimulation,
  };
};
