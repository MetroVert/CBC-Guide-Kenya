import type { InteractiveLearningModule } from "../../types/subject";
import { elementsAndCompoundsModule } from "./scienceTopicElementsAndCompounds";
import { physicalAndChemicalChangesModule } from "./scienceTopicPhysicalAndChemicalChanges";
import { classesOfFireModule } from "./scienceTopicClassesOfFire";
import { theCellModule } from "./scienceTopicTheCell";
import { movementOfMaterialsModule } from "./scienceTopicMovementOfMaterials";
import { reproductionInHumanBeingsModule } from "./scienceTopicReproductionInHumanBeings";
import { transformationOfEnergyModule } from "./scienceTopicTransformationOfEnergy";
import { pressureModule } from "./scienceTopicPressure";
import { integersModule } from "./mathTopicIntegers";
import { fractionsModule } from "./mathTopicFractions";
import { decimalsModule } from "./mathTopicDecimals";
import { squaresAndSquareRootsModule } from "./mathTopicSquaresAndSquareRoots";
import { ratesRatioProportionsPercentagesModule } from "./mathTopicRatesRatioProportionsPercentages";
import { algebraicExpressionsModule } from "./mathTopicAlgebraicExpressions";
import { linearEquationsModule } from "./mathTopicLinearEquations";
import { circlesModule } from "./mathTopicCircles";
import { areaModule } from "./mathTopicArea";
import { moneyModule } from "./mathTopicMoney";
import { geometricalConstructionsModule } from "./mathTopicGeometricalConstructions";
import { coordinatesAndGraphsModule } from "./mathTopicCoordinatesAndGraphs";
import { scaleDrawingModule } from "./mathTopicScaleDrawing";
import { commonSolidsModule } from "./mathTopicCommonSolids";
import { dataRepresentationModule } from "./mathTopicDataRepresentation";
import { probabilityModule } from "./mathTopicProbability";

export interface TopicPageEntry {
  /** Subject slug, e.g. "mathematics" */
  subject: string;
  subjectName: string;
  /** Last part of the address, e.g. "integers" */
  slug: string;
  /** Must match the topic card title on the subject page exactly */
  topicTitle: string;
  module: InteractiveLearningModule;
}

// Add one entry here for every finished topic. Order = Previous/Next order,
// so keep it in the same order as the topic cards on the subject page.
export const topicPages: TopicPageEntry[] = [
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "integers",
    topicTitle: "Integers",
    module: integersModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "fractions",
    topicTitle: "Fractions",
    module: fractionsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "decimals",
    topicTitle: "Decimals",
    module: decimalsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "squares-and-square-roots",
    topicTitle: "Squares and Square Roots",
    module: squaresAndSquareRootsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "rates-ratio-proportions-and-percentages",
    topicTitle: "Rates, Ratio, Proportions and Percentages",
    module: ratesRatioProportionsPercentagesModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "algebraic-expressions",
    topicTitle: "Algebraic Expressions",
    module: algebraicExpressionsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "linear-equations",
    topicTitle: "Linear Equations",
    module: linearEquationsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "circles",
    topicTitle: "Circles",
    module: circlesModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "area",
    topicTitle: "Area",
    module: areaModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "money",
    topicTitle: "Money",
    module: moneyModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "geometrical-constructions",
    topicTitle: "Geometrical Constructions",
    module: geometricalConstructionsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "coordinates-and-graphs",
    topicTitle: "Coordinates and Graphs",
    module: coordinatesAndGraphsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "scale-drawing",
    topicTitle: "Scale Drawing",
    module: scaleDrawingModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "common-solids",
    topicTitle: "Common Solids",
    module: commonSolidsModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "data-representation-and-interpretation",
    topicTitle: "Data Representation and Interpretation",
    module: dataRepresentationModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "probability",
    topicTitle: "Probability",
    module: probabilityModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "elements-and-compounds",
    topicTitle: "Elements and Compounds",
    module: elementsAndCompoundsModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "physical-and-chemical-changes",
    topicTitle: "Physical and Chemical Changes",
    module: physicalAndChemicalChangesModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "classes-of-fire",
    topicTitle: "Classes of Fire",
    module: classesOfFireModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "the-cell",
    topicTitle: "The Cell",
    module: theCellModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "movement-of-materials-in-and-out-of-the-cell",
    topicTitle: "Movement of Materials in and out of the Cell",
    module: movementOfMaterialsModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "reproduction-in-human-beings",
    topicTitle: "Reproduction in Human Beings",
    module: reproductionInHumanBeingsModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "transformation-of-energy",
    topicTitle: "Transformation of Energy",
    module: transformationOfEnergyModule,
  },
  {
    subject: "integrated-science",
    subjectName: "Integrated Science",
    slug: "pressure",
    topicTitle: "Pressure",
    module: pressureModule,
  },
];

export function getTopicPages(subject: string): TopicPageEntry[] {
  return topicPages.filter((t) => t.subject === subject);
}

export function getTopicPage(
  subject: string,
  slug: string,
): TopicPageEntry | undefined {
  return topicPages.find((t) => t.subject === subject && t.slug === slug);
}