import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmergingRiskService {


  // Emerging risks data
  emergingRiskData: any = {
    "description": "",
    "signalSource": "",
    "severity": "",
    "status": "Draft",
    "dateCreated": ""
  };

  // List of all the emerging risks
  emergingRiskList: any = [];


  // Clear Data
  clearData() {
    this.emergingRiskData = {
      "description": "",
      "signalSource": "",
      "severity": "",
      "status": "Draft",
      "dateCreated": ""
    }

  }

}