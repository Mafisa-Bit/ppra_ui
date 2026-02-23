import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StrategicPlanService {


    strategicPlanList: any = [
      {
        "financialYear": 1,
        "id": 1,
        "strategicPlanId": "SP-001",
        "strategicOutcomeList": [
            {
                "strategicOutcome": "Strategic outcome goes here.",
                "goalStatement": "Goal statement goes here.",
                "programme": 1,
                "id": 1,
                "uniqueId": "G001-2023"
            }
        ],
        "dateCreated": "2026-02-23 14:37:10"
      },
      {
          "financialYear": 2,
          "id": 2,
          "strategicPlanId": "SP-002",
          "strategicOutcomeList": [
              {
                  "strategicOutcome": "Strategic Outcome goes here",
                  "goalStatement": "Goal Statement goes here.",
                  "programme": 2,
                  "id": 1,
                  "uniqueId": "G001-2024"
              }
          ],
          "dateCreated": "2026-02-23 16:37:59"
      },
      {
          "financialYear": 3,
          "id": 3,
          "strategicPlanId": "SP-003",
          "strategicOutcomeList": [
              {
                  "strategicOutcome": "Strategic Outcome goes here",
                  "goalStatement": "Goal Statement goes here.",
                  "programme": 3,
                  "id": 1,
                  "uniqueId": "G001-2025"
              }
          ],
          "dateCreated": "2026-02-23 16:37:59"
      }
    ];

    getStrategicPlanDataById(id: number) {
      let strategicPlanData = this.strategicPlanList.find((strategicPlan: any) => strategicPlan.id === id);
      if(!strategicPlanData){
        // Handle case when strategic plan is not found
        return {
          financialYear: 0,
          id: 0,
          strategicPlanId: '',
          strategicOutcomeList: [],
          dateCreated: ''
        }
      }
      return strategicPlanData;
    }

}