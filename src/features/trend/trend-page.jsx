import React, { useState } from "react";
import { useUsDailyData } from "hooks/use-us-daily-data";
import { useStatesDailyData } from "hooks/use-states-daily-data";
import { PageContainer } from "components/page-container";
import { Sidebar } from "features/trend/sidebar";
import { SELECTIONS } from "./data-filter";
import { Featured } from "./featured";
import "./trend-page.css";

export const TrendPage = () => {
  const { isLoading: isLoadingDaily, data: usDailyData } = useUsDailyData();
  const {
    isLoading: isLoadingStates,
    data: statesDailyData,
    states,
  } = useStatesDailyData();

  const [selectedState, setSelectedState] = useState(
    localStorage.getItem("selectedState") || undefined
  );

  const [selectedFilter, setSelectedFilter] = useState(
    localStorage.getItem("selectedFilter") || SELECTIONS.time
  );

  const onSelectState = (state) => {
    if (selectedState === state) {
      localStorage.removeItem("selectedState");
      setSelectedState(undefined);
    } else {
      localStorage.setItem("selectedState", state);
      setSelectedState(state);
    }
  };

  const onSelectFilter = (selection) => {
    localStorage.setItem("selectedFilter", selection);
    setSelectedFilter(selection);
  };

  return (
    <PageContainer>
      <Sidebar
        states={states}
        isLoading={isLoadingStates}
        selectedState={selectedState}
        onSelectState={onSelectState}
        statesDailyData={statesDailyData}
        usDailyData={usDailyData}
      />
      <Featured
        dailyData={statesDailyData[selectedState] || usDailyData}
        selectedState={selectedState}
        selectedFilter={selectedFilter}
        onSelectFilter={onSelectFilter}
        isLoading={isLoadingDaily}
      />
    </PageContainer>
  );
};
