import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IncidentsService {


  // Incidents data
  incidentData: any = {
    "date": "",
    "severity": "",
    "classification": "",
    "riskId": "",
    "containmentAction": "",
    "status": "Draft",
    "dateCreated": ""
  };

  // List of all the incidents
  incidentList: any = [];


  // Clear Data
  clearData() {
    this.incidentData = {
        "date": "",
        "severity": "",
        "classification": "",
        "riskId": "",
        "containmentAction": "",
        "status": "Draft",
        "dateCreated": ""
    }

  }

}