import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class riskRegistersService {


  // Risk registers data
  riskRegisterData: any = {
    "definitionDetails": {
          "linkedStrategicPlan": "",
          "linkedStrategicObjective": "",
          "outputIndicator": "",
          "annualTarget": "",
          "businessUnit": "",
          "riskRegisterType": "",
          "riskTitle": "",
          "riskCategory": "",
          "owner": "",
          "riskStatement": "",
          "rootCauses": "",
          "consequences": "",
          "keyRiskIndicators": ""
      },
      "assessmentDetails": {
          "likelihood": "",
          "impact": ""
      },
      "controlDetails": {
          "overallControlEffectiveness": "",
          "controlList": []
      },
      "actionPlanDetails": {
          "actionPlanList": []
      },
      "status": "Draft",
      "locked": false,
      "dateCreated": ""
  };

  // List of all the risk registers
  riskRegisterList: any = [];


  // Clear Data
  clearData() {
    this.riskRegisterData = {
      "controlDetails": {
          "overallControlEffectiveness": "",
          "controlList": []
      },
      "actionPlanDetails": {
          "actionPlanList": []
      },
      "definitionDetails": {
          "annualPerformancePlan": "",
          "outputIndicator": "",
          "annualTarget": "",
          "businessUnit": "HR",
          "riskTitle": "",
          "riskCategory": "",
          "owner": "",
          "riskStatement": "",
          "rootCauses": "",
          "consequences": ""
      },
      "assessmentDetails": {
          "likelihood": "",
          "impact": ""
      }
    }

  }

}