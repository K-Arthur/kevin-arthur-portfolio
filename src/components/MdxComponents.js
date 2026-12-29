// MdxComponents - Server-compatible component mappings for MDX content
// Note: The 'img' component is a server component that renders as the ClickableImage client component
//
// Heavy interactive components (three.js, charts, games, framer-motion demos) are
// loaded lazily via MdxLazy so their JavaScript is code-split and only mounted
// when scrolled near the viewport. This keeps them off the initial critical path
// and is the biggest win for LCP / TBT / TTI on the case-study pages.
import { ClickableImage } from './ui/ImageLightbox';
import CaseStudyFigure from './case-studies/CaseStudyFigure';
import {
  ResultsHighlight,
  ReadabilityChart,
  PaperToggle,
  ImageComparison,
  AccuracyGraph,
  ConfidenceSimulator,
  HeatmapToggle,
  EfficiencyCalculator,
  WorkflowDemo,
  SmartComments,
  BounceRateCounter,
  CandyFace,
  Interactive404Game,
  GlitchGallery,
  ColorPaletteExplorer,
  DesignPrincipleCards,
  ComparisonSlider,
  CaseStudySummary,
  PrincipleCallout,
  StalenessSimulator,
  ModelSwitcher,
  DiffReviewDemo,
  TestWall,
  ArchitectureExplorer,
  RenderPipelineExplorer,
  DocumentModelExplorer,
  DisciplineSwitcher,
  MonorepoStats,
  ProjectTimeline,
  FailureExplorer,
  DecisionStory,
  PolicyInbox,
  ChannelApprovalDemo,
  QuickStartFlow,
  EnginePinExplorer,
  HutchLead,
  HutchPackagingDecision,
  SimilarityBands,
  WardrobeBoundary,
} from './MdxLazy';

// Custom component to replace the default <img> tag in MDX content
// Using the ClickableImage client component for fullscreen capability
const MdxImage = (props) => (
  <ClickableImage
    src={props.src}
    alt={props.alt || ''}
    width={850}
    height={550}
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 850px"
    quality={90}
    {...props}
  />
);

// Wrap tables in a horizontally scrollable container so wide tables
// do not squeeze or clip on narrow screens. The case study stylesheet's
// table styles still apply to the table inside the wrapper.
const MdxTable = (props) => (
  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
    <table {...props} />
  </div>
);

const MdxPre = (props) => (
  <pre {...props} tabIndex={0} />
);

export const mdxComponents = {
  img: MdxImage,
  table: MdxTable,
  pre: MdxPre,
  ResultsHighlight,
  ReadabilityChart,
  PaperToggle,
  ImageComparison,
  AccuracyGraph,
  ConfidenceSimulator,
  HeatmapToggle,
  EfficiencyCalculator,
  WorkflowDemo,
  SmartComments,
  BounceRateCounter,
  CandyFace,
  Interactive404Game,
  GlitchGallery,
  ColorPaletteExplorer,
  DesignPrincipleCards,
  ComparisonSlider,
  CaseStudySummary,
  PrincipleCallout,
  StalenessSimulator,
  ModelSwitcher,
  DiffReviewDemo,
  TestWall,
  ArchitectureExplorer,
  RenderPipelineExplorer,
  DocumentModelExplorer,
  DisciplineSwitcher,
  MonorepoStats,
  ProjectTimeline,
  FailureExplorer,
  DecisionStory,
  CaseStudyFigure,
  PolicyInbox,
  ChannelApprovalDemo,
  QuickStartFlow,
  EnginePinExplorer,
  HutchLead,
  HutchPackagingDecision,
  SimilarityBands,
  WardrobeBoundary,
};