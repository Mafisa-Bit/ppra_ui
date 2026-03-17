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
         "definitionDetails": {
            "linkedStrategicPlan": "",
            "linkedStrategicObjective": "",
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
    }

  }

}