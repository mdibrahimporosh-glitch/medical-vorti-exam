import React from 'react';
import { Eye } from 'lucide-react';
import type { DiagramId } from '../../types/biology';
import {
  BacteriaStructureSvg,
  BacterialDiseasesChartSvg,
  EntamoebaVsPlasmodiumSvg,
  NitrogenBacteriaSvg,
  PlasmodiumCycleSvg,
  T2PhageTmvSvg,
  VirusVsBacteriaDiseasesSvg,
} from './Ch1Diagrams';
import {
  AnaerobicFermentationSvg,
  C4VsC3Svg,
  DiffusionOsmosisSvg,
  GlycolysisKrebsSvg,
  MineralAbsorptionSvg,
  StomataOpenCloseSvg,
  ZSchemeSvg,
} from './Ch2Diagrams';
import {
  CranialNervesSvg,
  EndocrineGlandsSvg,
  EntericNervousSvg,
  HumanBrainSvg,
  HumanEarSvg,
  HumanEyeSvg,
} from './Ch3Diagrams';
import {
  BloodClottingSvg,
  BloodPhLymphSvg,
  CardiacCycleSvg,
  CirculationPathsSvg,
  FiveWbcSvg,
  HeartDiseaseToolsSvg,
  HeartValvesNodesSvg,
} from './Ch4Diagrams';
import {
  BmiNutritionSvg,
  DigestiveEnzymesSvg,
  IsletsHormonesSvg,
  LiverGallbladderPancreasSvg,
  StomachParietalSvg,
  ToothTongueSvg,
  VillusLayersSvg,
} from './Ch5Diagrams';
import {
  AminoAcidsProteinsSvg,
  BiomoleculeBondsSvg,
  CarbsClassificationSvg,
  EnzymeKineticsSvg,
  LipidsClassesSvg,
  SecondaryMetabolitesSvg,
} from './Ch6Diagrams';
import {
  DnaDoubleHelixSvg,
  DnaReplicationCodeSvg,
  FluidMosaicCellSvg,
  GolgiLysosomeErSvg,
  MitochondriaChloroplastRibosomeSvg,
  PeroxisomeGlyoxysomeSvg,
  ProkaryoteVsEukaryoteSvg,
} from './Ch7Diagrams';
import {
  GrasshopperCirculationExcretionSvg,
  HydraNematocystsSvg,
  HydraSymbiosisSvg,
  OmmatidiumEyeSvg,
  RohuVenousHeartSvg,
  RohuVesselsHaldaSvg,
} from './Ch8Diagrams';
import {
  BodyLeversSvg,
  BoneFractureRiceSvg,
  HaversianBoneSystemSvg,
  HumanSkeleton206Svg,
  SarcomereMuscleSvg,
  VertebralColumnRibsSvg,
} from './Ch9Diagrams';
import {
  ChordataClassesSvg,
  ChordataSubphylaSvg,
  CoelomTypesSvg,
  InvertebratePhylaSvg,
  MinorPhylaBiodiversitySvg,
  ScientificNamesMatchSvg,
} from './Ch10Diagrams';
import type { SvgDiagramProps } from './SvgLabel';
import { ILLUSTRATED_PLATES, IllustratedPlate } from './IllustratedPlate';

const DIAGRAM_COMPONENTS: Record<DiagramId, React.FC<SvgDiagramProps>> = {
  // Phase 1
  plasmodium_cycle: PlasmodiumCycleSvg,
  virus_vs_bacteria_diseases: VirusVsBacteriaDiseasesSvg,
  t2_phage_tmv: T2PhageTmvSvg,
  bacteria_structure: BacteriaStructureSvg,
  bacterial_diseases_chart: BacterialDiseasesChartSvg,
  nitrogen_bacteria: NitrogenBacteriaSvg,
  entamoeba_vs_plasmodium: EntamoebaVsPlasmodiumSvg,
  glycolysis_krebs: GlycolysisKrebsSvg,
  mineral_absorption: MineralAbsorptionSvg,
  z_scheme: ZSchemeSvg,
  anaerobic_fermentation: AnaerobicFermentationSvg,
  stomata_open_close: StomataOpenCloseSvg,
  diffusion_osmosis: DiffusionOsmosisSvg,
  c4_vs_c3: C4VsC3Svg,
  human_brain: HumanBrainSvg,
  endocrine_glands: EndocrineGlandsSvg,
  cranial_nerves: CranialNervesSvg,
  human_eye: HumanEyeSvg,
  human_ear: HumanEarSvg,
  enteric_nervous: EntericNervousSvg,
  five_wbc: FiveWbcSvg,
  heart_valves_nodes: HeartValvesNodesSvg,
  cardiac_cycle: CardiacCycleSvg,
  blood_ph_lymph: BloodPhLymphSvg,
  blood_clotting: BloodClottingSvg,
  heart_disease_tools: HeartDiseaseToolsSvg,
  circulation_paths: CirculationPathsSvg,
  villus_layers: VillusLayersSvg,
  digestive_enzymes: DigestiveEnzymesSvg,
  liver_gallbladder_pancreas: LiverGallbladderPancreasSvg,
  islets_hormones: IsletsHormonesSvg,
  stomach_parietal: StomachParietalSvg,
  tooth_tongue: ToothTongueSvg,
  bmi_nutrition: BmiNutritionSvg,
  // Phase 2
  carbs_classification: CarbsClassificationSvg,
  amino_acids_proteins: AminoAcidsProteinsSvg,
  enzyme_kinetics: EnzymeKineticsSvg,
  lipids_classes: LipidsClassesSvg,
  biomolecule_bonds: BiomoleculeBondsSvg,
  secondary_metabolites: SecondaryMetabolitesSvg,
  fluid_mosaic_cell: FluidMosaicCellSvg,
  mitochondria_chloroplast_ribosome: MitochondriaChloroplastRibosomeSvg,
  golgi_lysosome_er: GolgiLysosomeErSvg,
  dna_double_helix: DnaDoubleHelixSvg,
  dna_replication_code: DnaReplicationCodeSvg,
  prokaryote_vs_eukaryote: ProkaryoteVsEukaryoteSvg,
  peroxisome_glyoxysome: PeroxisomeGlyoxysomeSvg,
  hydra_nematocysts: HydraNematocystsSvg,
  hydra_symbiosis: HydraSymbiosisSvg,
  ommatidium_eye: OmmatidiumEyeSvg,
  grasshopper_circulation_excretion: GrasshopperCirculationExcretionSvg,
  rohu_venous_heart: RohuVenousHeartSvg,
  rohu_vessels_halda: RohuVesselsHaldaSvg,
  human_skeleton_206: HumanSkeleton206Svg,
  vertebral_column_ribs: VertebralColumnRibsSvg,
  haversian_bone_system: HaversianBoneSystemSvg,
  sarcomere_muscle: SarcomereMuscleSvg,
  bone_fracture_rice: BoneFractureRiceSvg,
  body_levers: BodyLeversSvg,
  coelom_types: CoelomTypesSvg,
  invertebrate_phyla: InvertebratePhylaSvg,
  chordata_subphyla: ChordataSubphylaSvg,
  chordata_classes: ChordataClassesSvg,
  minor_phyla_biodiversity: MinorPhylaBiodiversitySvg,
  scientific_names_match: ScientificNamesMatchSvg,
};

interface DiagramRendererProps {
  diagramId: DiagramId;
  hideLabels: boolean;
  onToggleHideLabels?: () => void;
  quizPartLetter?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  showSelfTestToggle?: boolean;
  typeLabel?: string;
}

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({
  diagramId,
  hideLabels,
  onToggleHideLabels,
  quizPartLetter,
  showSelfTestToggle = true,
  typeLabel,
}) => {
  const SvgComponent = DIAGRAM_COMPONENTS[diagramId];
  const plateConfig = ILLUSTRATED_PLATES[diagramId];

  const svgFallback = (
    <div className="p-2.5 bg-[#FAF8F2] dark:bg-[#EAE4D7] dark:brightness-95">
      <SvgComponent hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    </div>
  );

  return (
    <div className="flex flex-col gap-2.5">
      <div
        className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FAF8F2] dark:bg-[#EAE4D7] overflow-hidden shadow-sm transition-colors"
        data-testid={`diagram-${diagramId}`}
        data-labels-hidden={hideLabels ? 'true' : 'false'}
        data-plate-type={plateConfig ? 'illustrated' : 'vector'}
      >
        {plateConfig ? (
          <IllustratedPlate
            config={plateConfig}
            hideLabels={hideLabels}
            quizPartLetter={quizPartLetter}
            fallback={svgFallback}
          />
        ) : (
          svgFallback
        )}
      </div>

      {showSelfTestToggle && onToggleHideLabels && !quizPartLetter && (
        <button
          type="button"
          onClick={onToggleHideLabels}
          aria-pressed={hideLabels}
          aria-label={
            hideLabels
              ? `${typeLabel ?? 'চিত্রের'} লেবেল দেখাও`
              : `${typeLabel ?? 'চিত্রের'} লেবেল লুকাও (সেলফ-টেস্ট)`
          }
          className={`inline-flex items-center justify-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            hideLabels
              ? 'bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 border-[#2E7D67]/45 dark:border-[#5FA892]/45 text-[#2E7D67] dark:text-[#5FA892] hover:bg-[#2E7D67]/20 dark:hover:bg-[#5FA892]/25'
              : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#2B2620] dark:text-[#E8E2D5] hover:border-[#2E7D67]/50 dark:hover:border-[#5FA892]/50 hover:text-[#2E7D67] dark:hover:text-[#5FA892]'
          }`}
        >
          {hideLabels ? (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>লেবেল দেখাও (উত্তর মেলাও)</span>
            </>
          ) : (
            <span>👁️ লেবেল লুকাও (সেলফ-টেস্ট)</span>
          )}
        </button>
      )}
    </div>
  );
};
