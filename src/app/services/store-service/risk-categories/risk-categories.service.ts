import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class RiskCategoriesService {
  private readonly url = `${API_BASE_URL}/reference/risk-categories`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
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

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.riskCategoryList = response.items.map((item: any) => ({
          id: item.id,
          description: item.name
        }));
      }
    });
  }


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

