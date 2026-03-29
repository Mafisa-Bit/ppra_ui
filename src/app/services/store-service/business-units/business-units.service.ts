import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class BusinessUnitsService {
  private readonly url = `${API_BASE_URL}/reference/business-units`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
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
      abbr: 'COS'
    },
    { 
      id: 4, 
      businessUnit: 'Corporate Legal Services',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'LEG'
    },
    { 
      id: 5, 
      businessUnit: 'Education, Professionalisation',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'EPD'
    },
    { 
      id: 6, 
      businessUnit: 'CPD',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'EPC'
    },
    { 
      id: 7, 
      businessUnit: 'Customer Relations',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'CRM'
    },
    { 
      id: 8, 
      businessUnit: 'Debtors & Recoveries',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'DM'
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
      abbr: 'FM'
    },
    { 
      id: 11, 
      businessUnit: 'Marketing and Communications',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'MKT'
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
      abbr: 'HRM'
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
      abbr: 'SRM'
    },
    { 
      id: 18, 
      businessUnit: 'Risk Management',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'RCM'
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
      abbr: 'INV'
    },
    { 
      id: 21, 
      businessUnit: 'Licencing and Registration',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'REG'
    },
    { 
      id: 22, 
      businessUnit: 'SPME',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'SPME'
    },
    { 
      id: 23, 
      businessUnit: 'Fidelity Fund',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'FF'
    },
    { 
      id: 24, 
      businessUnit: 'Research',
      riskOwner: 'Dineo Mphahlele',
      champion: '',
      abbr: 'RES'
    }
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.businessUnitList = response.items.map((item: any) => ({
          id: item.id,
          businessUnit: item.name,
          riskOwner: item.extra?.risk_owner || '',
          champion: item.extra?.champion || '',
          abbr: item.code || ''
        }));
      }
    });
  }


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
