import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiskCategoriesService {

  
  riskCategoryList: any = [
    { 
      id: 1, 
      description: 'Strategic',
    },
    { 
      id: 2, 
      description: 'Operational',
    },
    { 
      id: 3, 
      description: 'Financial',
    },
    { 
      id: 4, 
      description: 'Compliance/Legal',
    },
    {
      id: 5,
      description: 'Reputational',
    },
    {
      id: 6,
      description: 'Environmental',
    },
    {
      id: 7,
      description: 'Technology/Cyber',
    }
  ]


  getRiskCategoryDataById(id: number) {
    let riskCategoryData = this.riskCategoryList.find((riskCategory: any) => riskCategory.id === id);
    if(!riskCategoryData){
      // Handle case when risk category is not found
      return {
        id: 0,
        description: '',
      }
    }
    return riskCategoryData;
  }

}


