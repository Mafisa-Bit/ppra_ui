import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class annualPerformancePlanService {


    annualPerformancePlanList: any = [];

    getAnnualPerformancePlanDataById(id: number) {
      let annualPerformancePlanData = this.annualPerformancePlanList.find((annualPerformancePlan: any) => annualPerformancePlan.id === id);
      if(!annualPerformancePlanData){
        // Handle case when annual performance plan is not found
        return {
          financialYear: 0,
          id: 0,
          strategicPlan: 0,
          strategicOutcomeList: [],
          dateCreated: ''
        }
      }
      return annualPerformancePlanData;
    }
}