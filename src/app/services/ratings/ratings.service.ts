import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RatingsService {

  getRatingTotalScore(likelihood: any, impact: any): number {
    const likelihoodValue = likelihood !== '' ? likelihood : 0;
    const impactValue = impact !== '' ? impact : 0;
    return Number(likelihoodValue) * Number(impactValue);
  }

  getRatingColorClass(score: number): string {
    if (score >= 0 && score <=5) {
      return 'badge-green';
    } else if (score > 5 && score <= 14) {
      return 'badge-amber';
    } else if (score > 14 && score <= 25) {
      return 'badge-danger';
    } else {
      return 'badge-green'; // Default color for out-of-range scores
    }
  }
  getRatingLabel(score: number): string {
    if (score >= 0 && score <=5) {
      return 'Low Risk';
    } else if (score > 5 && score <= 14) {
      return 'Medium Risk';
    } else if (score > 14 && score <= 19) {
      return 'High Risk';
    }  else if (score > 19 && score <= 25) {
      return 'Very High Risk';
    } else {
      return 'Low Risk'; // Default color for out-of-range scores
    }
  }

  /**
   * Calculates the residual risk based on control effectiveness percentage.
   * Residual risk represents the remaining risk after applying controls.
   * @param effectiveness - The control effectiveness as a percentage (0-100)
   * @returns The residual risk as a decimal (0-1)
   * @example
   * // 10% effectiveness returns 0.90 residual risk
   * // 40% effectiveness returns 0.60 residual risk
   * // 90% effectiveness returns 0.10 residual risk
   */
  calculateResidualRisk(effectiveness: number): number {
    if (effectiveness < 0 || effectiveness > 100) {
      return 1; // If invalid, assume no control effectiveness (100% residual risk)
    }
    return parseFloat((1 - (effectiveness / 100)).toFixed(2));
  }

  /**
   * Returns the color class for residual risk based on the risk matrix.
   * @param residualRisk - The residual risk value as a decimal (0-1)
   * @returns The CSS class name for the corresponding risk level
   * @example
   * // 0.1 returns 'badge-green' (low risk)
   * // 0.35 returns 'badge-amber' (medium risk)
   * // 0.75 returns 'badge-danger' (high risk)
   */
  getResidualRiskColorClass(residualRisk: number): string {
    if (residualRisk >= 0 && residualRisk <= 0.2) {
      return 'badge-green'; // Low risk
    } else if (residualRisk > 0.2 && residualRisk <= 0.5) {
      return 'badge-amber'; // Medium risk
    } else if (residualRisk > 0.5 && residualRisk <= 1) {
      return 'badge-danger'; // High risk
    } else {
      return 'badge-green'; // Default for out-of-range values
    }
  }

   /**
   * Returns the label for residual risk based on the risk matrix.
   * @param residualRisk - The residual risk value as a decimal (0-1)
   * @returns The label for the corresponding risk level
   * @example
   * // 0.1 returns 'Effective' (low risk)
   * // 0.35 returns 'Partially Effective' (medium risk)
   * // 0.75 returns 'Poor / Ineffective' (high risk)
   */
  getResidualRiskLabel(residualRisk: number): string {
    if (residualRisk >= 0 && residualRisk <= 0.2) {
      return 'Effective'; // Low risk
    } else if (residualRisk > 0.2 && residualRisk <= 0.5) {
      return 'Partially Effective'; // Medium risk
    } else if (residualRisk > 0.5 && residualRisk <= 1) {
      return 'Poor Ineffective'; // High risk
    } else {
      return 'Effective'; // Default for out-of-range values
    }
  }


  getOverallEffectiveness(controlList: any[]): string {
    if(controlList.length === 0){
      return '0%';
    }
    const totalEffectiveness = controlList.reduce((total: number, control: any) => {
      const effectivenessNum = parseFloat(control.effectiveness.toString().replace('%', ''));
      return total + (isNaN(effectivenessNum) ? 0 : effectivenessNum);
    }, 0);
    const averageEffectiveness = totalEffectiveness / controlList.length;
    return averageEffectiveness.toFixed(2) + '%';
  }

  getSeverityColorClass(severity: string): string {
    if (severity === 'Low') {
      return 'badge-green'; // Low risk
    } else if (severity === 'Medium') {
      return 'badge-amber'; // Medium risk
    } else if (severity === 'High') {
      return 'badge-danger'; // High risk
    } else if (severity === 'Very High') {
      return 'badge-danger'; // Very High risk
    }  else if (severity === 'Extreme') {
      return 'badge-danger'; // Extreme risk
    }  else if (severity === 'Critical') {
      return 'badge-danger'; // Critical risk
    }  else {
      return 'badge-green'; // Default for out-of-range values
    }
  }

}


