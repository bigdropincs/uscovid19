import useSWR from "swr";
import { formatDaily } from "utils/formatter";

export const useGetStatesDailyData = () => {
  const { data = [] } = useSWR(
    "https://raw.githubusercontent.com/bigdropincs/uscovid19/refs/heads/main/data/states.json"
  );

  let formatted = {};
  if (Array.isArray(data)) {
    formatted = data
      .map((d) => formatDaily(d))
      .sort((a, b) => a.date - b.date)
      .reduce((acc, state) => {
        if (!acc[state.state]) {
          acc[state.state] = [state];
        } else {
          acc[state.state].push(state);
        }
        return acc;
      }, {});
  }

  return {
    isLoading: !data.length,
    data: formatted,
    raw: data,
    states: Object.keys(formatted).sort(),
  };
};
