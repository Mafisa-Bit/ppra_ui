import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class RiskControlTypesService {
  private readonly url = `${API_BASE_URL}/reference/control-types`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
  riskControlTypeList: any = [
    { 
      id: 1, 
      description: 'Preventative',
    },
    { 
      id: 2, 
      description: 'Detective',
    },
    { 
      id: 3, 
      description: 'Corrective',
    },
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.riskControlTypeList = response.items.map((item: any) => ({
          id: item.id,
          description: item.name
        }));
      }
    });
  }


  getRiskControlTypeDataById(id: number) {
    let typeData = this.riskControlTypeList.find((type: any) => type.id === id);
    if(!typeData){
      // Handle case when type is not found
      return {
        id: 0,
        description: ''
      }
    }
    return typeData;
  }

}

