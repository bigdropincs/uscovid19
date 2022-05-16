import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SWRConfig } from "swr";
import { Navigation } from "components/navigation";
import { Footer } from "components/footer";
import { TrendPage } from "features/trend/trend-page";
import { DistributionPage } from "features/distribution/distribution-page";
import { ComparePage } from "features/compare/compare-page";
import { AboutPage } from "features/about/about-page";

const App = () => {
  return (
    <BrowserRouter>
      <SWRConfig
        value={{
          refreshInterval: 300000, // 5 mins
          fetcher: (...args) => fetch(...args).then((res) => res.json()),
        }}
      >
        <section
          className="text-gray-300 antialiased min-h-screen bg-gray-900 grid"
          style={{ gridTemplateRows: "auto 1fr auto" }}
        >
          <Navigation />
          <Routes>
            <Route path="/" element={<TrendPage />} />
            <Route path="/distribution" element={<DistributionPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
          <Footer />
        </section>
      </SWRConfig>
    </BrowserRouter>
  );
};

export default App;
