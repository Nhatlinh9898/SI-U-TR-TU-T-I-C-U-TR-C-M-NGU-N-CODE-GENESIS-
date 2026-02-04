export enum AppState {
  UPLOAD = 'UPLOAD',
  ANALYSIS = 'ANALYSIS',
  CONFIG = 'CONFIG',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT'
}

export interface FileData {
  name: string;
  content: string;
  language: string;
}

export interface RefactorConfig {
  targetLanguage: string;
  refactorStrategy: string;
  namingConvention: string;
  targetFramework: string;
  architecture: string;
  additionalInstructions: string;
}

export interface AnalysisNode {
  id: string;
  label: string;
  type: 'file' | 'function' | 'class' | 'module';
  status: 'pending' | 'scanning' | 'complete';
}

export interface RefactorResult {
  original: string;
  refactored: string;
  explanation: string;
}
