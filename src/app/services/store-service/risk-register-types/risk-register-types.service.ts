import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class RiskRegisterTypesService {
  private readonly url = `${API_BASE_URL}/reference/risk-register-types`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
  riskRegisterTypeList: any = [
    { 
      id: 1, 
      description: 'Strategic Level',
    },
    { 
      id: 2, 
      description: 'Operational Level',
    },
    { 
      id: 3, 
      description: 'Project Level',
    },
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.riskRegisterTypeList = response.items.map((item: any) => ({
          id: item.id,
          description: item.name
        }));
      }
    });
  }


  getRiskRegisterTypeDataById(id: number) {
    let riskRegisterTypeData = this.riskRegisterTypeList.find((r: any) => r.id === id);
    if(!riskRegisterTypeData){
      // Handle case when risk register type is not found
      return {
        id: 0,
        description: '',
      }
    }
    return riskRegisterTypeData;
  }

}

