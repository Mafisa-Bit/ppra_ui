import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RiskRegisterTypesService {

  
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


