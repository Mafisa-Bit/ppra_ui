import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ObjectivesService {


    objectiveList: any = [];

    getObjectiveDataById(id: number) {
      let objectiveData = this.objectiveList.find((a: any) => a.id.toString() === id.toString());
      if(!objectiveData){
        // Handle case when objective is not found
        return null
      }
      return objectiveData;
    }

}