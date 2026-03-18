import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BusinessUnitsService {

  
  businessUnitList: any = [
    { 
      id: 1, 
      businessUnit: 'Audit Compliance',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'AUD'
    },
    { 
      id: 2, 
      businessUnit: 'Claims',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CLM'
    },
    { 
      id: 3, 
      businessUnit: 'Company Secretariat',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CSC'
    },
    { 
      id: 4, 
      businessUnit: 'Corporate Legal Services',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CLS'
    },
    { 
      id: 5, 
      businessUnit: 'Education, Professionalisation',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'EDP'
    },
    { 
      id: 6, 
      businessUnit: 'CPD',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CPD'
    },
    { 
      id: 7, 
      businessUnit: 'Customer Relations',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CRL'
    },
    { 
      id: 8, 
      businessUnit: 'Debtors & Recoveries',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'DRC'
    },
    { 
      id: 9, 
      businessUnit: 'Ethics and Fraud',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'ETF'
    },
    { 
      id: 10, 
      businessUnit: 'Facilities and Maintenance',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'FAM'
    },
    { 
      id: 11, 
      businessUnit: 'Marketing and Communications',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'MAC'
    },
    { 
      id: 12, 
      businessUnit: 'Supply Chain Management',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'SCM'
    },
    { 
      id: 13, 
      businessUnit: 'Human Resources',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'HRS'
    },
    { 
      id: 14, 
      businessUnit: 'Finance',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'FIN'
    },
    { 
      id: 15, 
      businessUnit: 'Inspections',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'INS'
    },
    { 
      id: 16, 
      businessUnit: 'Property Sector Transformation',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'PST'
    },
    { 
      id: 17, 
      businessUnit: 'Stakeholder Engagement',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'STE'
    },
    { 
      id: 18, 
      businessUnit: 'Risk Management',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'RMG'
    },
    { 
      id: 19, 
      businessUnit: 'Information Communication Technology',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'ICT'
    },
    { 
      id: 20, 
      businessUnit: 'Investigations and Enforcement',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'INE'
    },
    { 
      id: 21, 
      businessUnit: 'Licencing and Registration',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'LRG'
    },
    { 
      id: 22, 
      businessUnit: 'SPME',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'SPM'
    },
    { 
      id: 23, 
      businessUnit: 'Fidelity Fund',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'FIF'
    },
    { 
      id: 24, 
      businessUnit: 'Research',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'RES'
    }
  ]


  getBusinessUnitDataById(id: number) {
    let businessUnitData = this.businessUnitList.find((businessUnit: any) => businessUnit.id.toString() === id.toString());
    if(!businessUnitData){
      // Handle case when business unit is not found
      return {
        id: 0,
        businessUnit: '',
        riskOwner: '',
        champion: '',
        abbr: ''
      }
    }
    return businessUnitData;
  }

}


