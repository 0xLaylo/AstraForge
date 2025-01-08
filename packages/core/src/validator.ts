/**
 * Input validation utilities
 */

export interface ValidationRule {
  validate(value: unknown): boolean;
  message: string;
}

export class Validator {
  private rules: ValidationRule[] = [];

  addRule(rule: ValidationRule): void {
    this.rules.push(rule);
  }

  validate(value: unknown): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    for (const rule of this.rules) {
      if (!rule.validate(value)) {
        errors.push(rule.message);
      }
    }
    return {
      valid: errors.length === 0,
      errors,
    };
  }
}

