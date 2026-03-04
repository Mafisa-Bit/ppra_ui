import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StrategicPlanService {


    strategicPlanList: any = [];

    getStrategicPlanDataById(id: number) {
      let strategicPlanData = this.strategicPlanList.find((strategicPlan: any) => strategicPlan.id === id);
      if(!strategicPlanData){
        // Handle case when strategic plan is not found
        return {
          financialYearStart: '',
          financialYearEnd: '',
          id: 0,
          strategicPlanId: '',
          strategicOutcomeList: [],
          dateCreated: ''
        }
      }
      return strategicPlanData;
    }

}