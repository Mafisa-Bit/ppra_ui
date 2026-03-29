import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class FinancialYearsService {
  private readonly url = `${API_BASE_URL}/reference/financial-years`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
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
    { 
      id: 6, 
      name: '2028',
      description: '2028'
    },
    { 
      id: 7, 
      name: '2029',
      description: '2029'
    },
    { 
      id: 8, 
      name: '2030',
      description: '2030'
    },
    { 
      id: 9, 
      name: '2031',
      description: '2031'
    },
    { 
      id: 10, 
      name: '2032',
      description: '2032'
    },
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.financialYearList = response.items.map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description
        }));
      }
    });
  }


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

