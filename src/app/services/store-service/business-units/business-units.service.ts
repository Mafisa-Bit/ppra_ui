import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BusinessUnitsService {

  
  businessUnitList: any = [
    { 
      id: 1, 
      businessUnit: 'Audit Compliance',
      riskOwner: 'Dineo Mphahlele - EM: Compliance Audits and Inspections',
      champion: 'Thomas Makupo - Audit Compliance Manager',
      abbr: 'AUD'
    },
    { 
      id: 2, 
      businessUnit: 'Claims',
      riskOwner: 'Clarence Catin',
      champion: 'Debra Vial',
      abbr: 'CLM'
    },
    { 
      id: 3, 
      businessUnit: 'Company Secretariat',
      riskOwner: 'Vacant',
      champion: 'Margaret Nguruve',
      abbr: 'COS'
    },
    { 
      id: 4, 
      businessUnit: 'Corporate Legal Services',
      riskOwner: 'Jonathan Thekiso-CCSO',
      champion: 'Vacant',
      abbr: 'LEG'
    },
    {
      id: 5,
      businessUnit: 'Education, Professionalisation',
      riskOwner: 'Zandile Mahlangu',
      champion: 'Thabang Modise',
      abbr: 'EPD'
    },
    {
      id: 6,
      businessUnit: 'CPD',
      riskOwner: '',
      champion: '',
      abbr: 'EPC'
    },
    {
      id: 7,
      businessUnit: 'Customer Relations',
      riskOwner: 'Jonathan Thekiso',
      champion: 'Thokozani Khumalo',
      abbr: 'CRM'
    },
    {
      id: 8,
      businessUnit: 'Debtors & Recoveries',
      riskOwner: 'Jacob Thamaga :  CFO',
      champion: 'Matshaya Murendeni',
      abbr: 'DM'
    },
    {
      id: 9,
      businessUnit: 'Ethics and Fraud',
      riskOwner: 'T. Ramaili',
      champion: 'D Mphahlele',
      abbr: ''
    },
    {
      id: 10,
      businessUnit: 'Facilities and Maintenance',
      riskOwner: 'Chief Corporate Support Officer: Jonathan Thekiso',
      champion: 'Caiphus Molepo',
      abbr: 'FM'
    },
    {
      id: 11,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 12,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 13,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 14,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 15,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 16,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 17,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 18,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 19,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 20,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 21,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 22,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 23,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 24,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    },
    {
      id: 25,
      businessUnit: '',
      riskOwner: '',
      champion: '',
      abbr: ''
    }
  ]


  getBusinessUnitDataById(id: number) {
    let businessUnitData = this.businessUnitList.find((businessUnit: any) => businessUnit.id === id);
    if(!businessUnitData){
      // Handle case when business unit is not found
      return {
        id: 0,
        name: '',
        description: ''
      }
    }
    return businessUnitData;
  }

}


