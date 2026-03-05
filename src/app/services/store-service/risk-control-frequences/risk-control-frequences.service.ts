import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiskControlFrequencesService {

  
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


