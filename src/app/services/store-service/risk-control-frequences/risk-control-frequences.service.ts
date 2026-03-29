import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class RiskControlFrequencesService {
  private readonly url = `${API_BASE_URL}/reference/control-frequencies`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
  frequencyList: any = [
    { 
      id: 1, 
      description: 'Daily',
    },
    { 
      id: 2, 
      description: 'Weekly',
    },
    { 
      id: 3, 
      description: 'Monthly',
    },
    { 
      id: 4, 
      description: 'Annually',
    },
    { 
      id: 5, 
      description: 'Ad-hoc',
    }
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.frequencyList = response.items.map((item: any) => ({
          id: item.id,
          description: item.name
        }));
      }
    });
  }


  getFrequencyDataById(id: number) {
    let frequencyData = this.frequencyList.find((frequency: any) => frequency.id === id);
    if(!frequencyData){
      // Handle case when frequency is not found
      return {
        id: 0,
        description: ''
      }
    }
    return frequencyData;
  }

}

