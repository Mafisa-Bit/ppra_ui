import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FinancialYearsService {

  
  financialYearList: any = [
    { 
      id: 1, 
      name: '2023',
      description: '2023'
    },
    { 
      id: 2, 
      name: '2024',
      description: '2024'
    },
    { 
      id: 3, 
      name: '2025',
      description: '2025'
    },
    { 
      id: 4, 
      name: '2026',
      description: '2026'
    },
    { 
      id: 5, 
      name: '2027',
      description: '2027'
    },
  ]


  getFinancialYearDataById(id: number) {
    let financialYearData = this.financialYearList.find((financialYear: any) => financialYear.id === id);
    if(!financialYearData){
      // Handle case when financial year is not found
      return {
        id: 0,
        name: '',
        description: ''
      }
    }
    return financialYearData;
  }

}


