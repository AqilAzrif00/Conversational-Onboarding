/**
 * Candidate data exports
 *
 * This module exports:
 * - Type definitions for candidates and related data
 * - Dataset collections for different scenarios
 * - Utility functions for calculating bucket counts
 *
 * To add a new dataset:
 * 1. Generate JSON using the synthetic-user-generator skill
 * 2. Import the JSON file below
 * 3. Add it to the datasets object
 */

// Re-export all types
export * from './types';

// Import types for type assertions

// Import datasets
import baristaHongKong from './barista-hong-kong.json';
import defaultCandidates from './default.json';
import entryBaristaAustralia from './entry-barista-australia.json';
import entryBaristaSingapore from './entry-barista-singapore.json';
import entryChemicalEngineerMalaysia from './entry-chemical-engineer-malaysia.json';
import entryCustomerServiceAustralia from './entry-customer-service-australia.json';
import entryCustomerServiceIndonesia from './entry-customer-service-indonesia.json';
import entryDataAnalystSingapore from './entry-data-analyst-singapore.json';
import midDataAnalystPhilippines from './mid-data-analyst-philippines.json';
import midDataAnalystSingapore from './mid-data-analyst-singapore.json';
import midProductManagerSingapore from './mid-product-manager-singapore.json';
import midSoftwareEngineerHongKong from './mid-software-engineer-hong-kong.json';
import seniorAccountantSingapore from './senior-accountant-singapore.json';
import seniorBaristaIndonesia from './senior-barista-indonesia.json';
import seniorBaristaNewZealand from './senior-barista-new-zealand.json';
import seniorNurseHongKong from './senior-nurse-hong-kong.json';
import seniorNurseNewZealand from './senior-nurse-new-zealand.json';
import seniorSoftwareEngineerSingapore from './senior-software-engineer-singapore.json';
import seniorWarehouseWorkerMalaysia from './senior-warehouse-worker-malaysia.json';
import seniorWarehouseWorkerNewZealand from './senior-warehouse-worker-new-zealand.json';
import type { Candidate } from './types';
import warehouseWorkerMalaysia from './warehouse-worker-malaysia.json';
import warehouseWorkerSydneyMelbourne from './warehouse-worker-sydney-melbourne.json';

/**
 * Available candidate datasets
 *
 * Add new datasets here after generating them with the synthetic-user-generator skill.
 * Each dataset should contain 100+ candidates for realistic testing.
 */
export const datasets = {
  /** Legacy dataset with 2 candidates - for basic testing */
  default: defaultCandidates as Candidate[],

  /** 150 mid-level barista candidates in Hong Kong */
  baristaHongKong: baristaHongKong as Candidate[],

  /** 100 senior-level accountant candidates in Singapore */
  seniorAccountantSingapore: seniorAccountantSingapore as Candidate[],

  /** 100 entry-level warehouse worker candidates in Malaysia */
  warehouseWorkerMalaysia: warehouseWorkerMalaysia as Candidate[],

  /** 25 senior-level registered nurse candidates in Hong Kong */
  seniorNurseHongKong: seniorNurseHongKong as Candidate[],

  /** 15 entry-level data analyst candidates in Singapore */
  entryDataAnalystSingapore: entryDataAnalystSingapore as Candidate[],

  /** 25 mid-level software engineer candidates in Hong Kong */
  midSoftwareEngineerHongKong: midSoftwareEngineerHongKong as Candidate[],

  /** 10 senior registered nurse candidates in New Zealand */
  seniorNurseNewZealand: seniorNurseNewZealand as Candidate[],

  /** 3 entry-level barista candidates in Australia */
  entryBaristaAustralia: entryBaristaAustralia as Candidate[],

  /** 4 mid-level data analyst candidates in Philippines */
  midDataAnalystPhilippines: midDataAnalystPhilippines as Candidate[],

  /** 2 mid-level product manager candidates in Singapore */
  midProductManagerSingapore: midProductManagerSingapore as Candidate[],

  /** 100 mid-level senior barista candidates in Indonesia */
  seniorBaristaIndonesia: seniorBaristaIndonesia as Candidate[],

  /** 3 senior barista candidates in New Zealand */
  seniorBaristaNewZealand: seniorBaristaNewZealand as Candidate[],

  /** 3 senior warehouse worker candidates in New Zealand */
  seniorWarehouseWorkerNewZealand:
    seniorWarehouseWorkerNewZealand as Candidate[],

  /** 2 entry-level barista candidates in Singapore */
  entryBaristaSingapore: entryBaristaSingapore as Candidate[],

  /** 5 senior warehouse worker candidates in Malaysia */
  seniorWarehouseWorkerMalaysia: seniorWarehouseWorkerMalaysia as Candidate[],

  /** 100 senior-level software engineer candidates in Singapore */
  seniorSoftwareEngineerSingapore:
    seniorSoftwareEngineerSingapore as Candidate[],

  /** 100 entry-level customer service representative candidates in Indonesia */
  entryCustomerServiceIndonesia: entryCustomerServiceIndonesia as Candidate[],

  /** 7 entry-level chemical engineer candidates in Malaysia */
  entryChemicalEngineerMalaysia: entryChemicalEngineerMalaysia as Candidate[],

  /** 12 warehouse worker candidates in Sydney/Melbourne - testing dataset with all variations */
  warehouseWorkerSydneyMelbourne: warehouseWorkerSydneyMelbourne as Candidate[],

  /** 5 entry-level customer service representative candidates in Australia */
  entryCustomerServiceAustralia: entryCustomerServiceAustralia as Candidate[],

  /** 25 mid-level data analyst candidates in Singapore */
  midDataAnalystSingapore: midDataAnalystSingapore as Candidate[],
} as const;

/** Type for dataset keys */
export type DatasetKey = keyof typeof datasets;

/** Get a dataset by key */
export function getDataset(key: DatasetKey): Candidate[] {
  return datasets[key];
}

/** List all available dataset keys */
export function getDatasetKeys(): DatasetKey[] {
  return Object.keys(datasets) as DatasetKey[];
}
