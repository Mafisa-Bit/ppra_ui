import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../../api/api.config';

@Injectable({
  providedIn: 'root'
})
export class ProgrammesService {
  private readonly url = `${API_BASE_URL}/reference/programmes`;
  constructor(private http: HttpClient) {
    this.load();
  }

  
  programmeList: any = [
    { 
      id: 1, 
      name: 'Programme 1',
      description: 'Finance and Administration'
    },
    { 
      id: 2, 
      name: 'Programme 2',
      description: 'Licensing'
    },
    { 
      id: 3, 
      name: 'Programme 3',
      description: 'Inspection And Enforcement'
    },
    { 
      id: 4, 
      name: 'Programme 4',
      description: 'Education, Professionalisation, CPD'
    },
    {
      id: 5,
      name: 'Programme 5',
      description: 'Research Centre'
    },
    {
      id: 6,
      name: 'Programme 6',
      description: 'Property Sector Transformation'
    },
    {
      id: 7,
      name: 'Programme 7',
      description: 'Transformation Fund'
    },
    {
      id: 8,
      name: 'Programme 8',
      description: 'Fidelity Fund'
    }
  ]

  load() {
    this.http.get<any>(this.url).subscribe({
      next: (response) => {
        this.programmeList = response.items.map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description
        }));
      }
    });
  }


  getProgrammeDataById(id: number) {
    let programmeData = this.programmeList.find((programme: any) => programme.id === id);
    if(!programmeData){
      // Handle case when programme is not found
      return {
        id: 0,
        name: '',
        description: ''
      }
    }
    return programmeData;
  }

}

