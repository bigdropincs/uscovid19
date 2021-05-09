import useSWR from "swr";
import { formatDaily } from "utils/formatter";

export const useGetUSDailyData = () => {
  const { data = [] } = useSWR(
    "https://raw.githubusercontent.com/bigdropincs/uscovid19/refs/heads/main/data/us.json"
  );
  let formatted = [];
  if (Array.isArray(data)) {
    formatted = data.map((d) => formatDaily(d)).sort((a, b) => a.date - b.date);
  }

  return { isLoading: !data.length, data: formatted };
};
