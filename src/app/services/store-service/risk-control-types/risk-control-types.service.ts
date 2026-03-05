import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiskControlTypesService {

  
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


