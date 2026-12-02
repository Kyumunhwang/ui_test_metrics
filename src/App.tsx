import { useState } from 'react';
import { CodeViewer } from './components/code/CodeViewer';
import { Sidebar } from './components/layout/Sidebar';
import { AllMetricsGridView } from './components/preview/AllMetricsGridView';
import { ReportStage } from './components/preview/ReportStage';
import {
  TEST_METRICS_12_PATTERNS,
  type MetricCategory,
  type MetricId,
} from './data/testMetrics12Patterns';

export default function App() {
  const [selectedId, setSelectedId] = useState<MetricId>('execution-rate');
  const [viewMode, setViewMode] = useState<'detail' | 'grid'>('detail');
  const [activeCategory, setActiveCategory] = useState<'전체' | MetricCategory>('전체');

  const selectedMetric =
    TEST_METRICS_12_PATTERNS.find((m) => m.id === selectedId) ?? TEST_METRICS_12_PATTERNS[0];

  const handleSelectMetric = (id: MetricId) => {
    setSelectedId(id);
    setViewMode('detail');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F4F6] text-[#191F28] lg:h-screen lg:flex-row lg:overflow-hidden">
      <Sidebar
        selectedId={selectedId}
        viewMode={viewMode}
        activeCategory={activeCategory}
        onSelectMetric={handleSelectMetric}
        onToggleViewMode={setViewMode}
        onSelectCategory={setActiveCategory}
      />

      {viewMode === 'grid' ? (
        <AllMetricsGridView
          activeCategory={activeCategory}
          selectedId={selectedId}
          onSelectMetric={handleSelectMetric}
        />
      ) : (
        <>
          <ReportStage
            metric={selectedMetric}
            onSelectMetric={handleSelectMetric}
            onOpenGrid={() => setViewMode('grid')}
          />
          <CodeViewer metric={selectedMetric} />
        </>
      )}
    </div>
  );
}
