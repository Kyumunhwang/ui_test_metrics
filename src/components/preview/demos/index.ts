import type { ComponentType } from 'react';
import type { MetricId } from '../../../data/testMetrics12Patterns';
import { AutomationRateDemo } from './AutomationRateDemo';
import { BlockerIssuesDemo } from './BlockerIssuesDemo';
import { CodeCoverageDemo } from './CodeCoverageDemo';
import { DefectDensityDemo } from './DefectDensityDemo';
import { DefectLeakageDemo } from './DefectLeakageDemo';
import { ExecutionRateDemo, type DemoProps } from './ExecutionRateDemo';
import { MttrDemo } from './MttrDemo';
import { OpenDefectsDemo } from './OpenDefectsDemo';
import { PassRateDemo } from './PassRateDemo';
import { ReopenRateDemo } from './ReopenRateDemo';
import { RequirementCoverageDemo } from './RequirementCoverageDemo';
import { SeverityDistributionDemo } from './SeverityDistributionDemo';

export const METRIC_DEMO_COMPONENTS: Record<MetricId, ComponentType<DemoProps>> = {
  'execution-rate': ExecutionRateDemo,
  'pass-rate': PassRateDemo,
  'defect-density': DefectDensityDemo,
  'reopen-rate': ReopenRateDemo,
  'defect-leakage': DefectLeakageDemo,
  'requirement-coverage': RequirementCoverageDemo,
  'code-coverage': CodeCoverageDemo,
  mttr: MttrDemo,
  'severity-distribution': SeverityDistributionDemo,
  'blocker-issues': BlockerIssuesDemo,
  'automation-rate': AutomationRateDemo,
  'open-defects': OpenDefectsDemo,
};
