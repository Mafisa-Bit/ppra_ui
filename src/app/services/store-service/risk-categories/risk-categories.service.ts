import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiskCategoriesService {

  
  riskCategoryList: any = [
    { 
      id: 1, 
      description: 'Strategic Risk',
    },
    { 
      id: 2, 
      description: 'Operational Risk',
    },
    { 
      id: 3, 
      description: 'Financial Risk',
    },
    { 
      id: 4, 
      description: 'Compliance / Legal Risk',
    },
    {
      id: 5,
      description: 'Reputational Risk',
    },
    {
      id: 6,
      description: 'Environmental Risk',
    },
    {
      id: 7,
      description: 'Technological / Cyber Risk',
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


