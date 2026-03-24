export interface MappingRule {
  pattern: string;
  replacement: string;
  isRegex: boolean;
}

export interface ConversionResult {
  line: number;
  vb: string;
  java: string;
}
