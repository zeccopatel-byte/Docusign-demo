export interface DocumentRow {
  id: string;
  name: string;
  parties: string[];
  type: string;
  value: string;
  effective: string;
  expires: string;
  hasAi: boolean;
  canCopilot?: boolean;
  copilotTitle?: string;
  copilotMetric?: string;
  copilotDescription?: string;
  copilotAction?: string;
}
